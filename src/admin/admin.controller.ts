import {
    Controller, UsePipes, ClassSerializerInterceptor,
    ValidationPipe, UseInterceptors
} from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { classToPlain } from 'class-transformer';
import { CreateAdminDto } from './dto/CreateAdminDto';
import { Admin } from './admin.entity';
import { AdminService } from './admin.service';
import { EditAdminDto } from './dto/EditAdminDto';
import { ValidateAdminDto } from './dto/ValidateAdminDto';
import { IValidationAdminResult } from './interfaces/IValidationAdminResult';


@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('admin')
export class AdminController {

    constructor(private adminService: AdminService) { }

    @MessagePattern({ cmd: 'admin-create' })
    create(data: CreateAdminDto): Promise<Admin> {
        return this.adminService.create(data);
    }

    @MessagePattern({ cmd: 'admin-edit' })
    edit(data: EditAdminDto): Promise<Admin> {
        return this.adminService.edit(data);
    }

    @MessagePattern({ cmd: 'admin-list' })
    getOne(): Promise<Admin[]> {
        return this.adminService.getList();
    }

    @MessagePattern({ cmd: 'admin-one' })
    async getList({ id }): Promise<Admin> {
        return await this.adminService.getOne({
            id
        });
    }

    @MessagePattern({ cmd: 'admin-delete' })
    async remove({ id }): Promise<void> {
        await this.adminService.remove(id);
    }

    @MessagePattern({ cmd: 'admin-validate' })
    async validate(data: ValidateAdminDto): Promise<IValidationAdminResult> {
        const admin = await this.adminService.getOne({ email: data.email });
        if (!admin) {
            return {
                isValid: false
            }
        }
        const result = await this.adminService.validate(admin, data.password);
        return {
            isValid: result,
            entity: classToPlain(admin)
        }
    }
}
