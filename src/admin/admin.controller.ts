import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { CreateAdminDto } from './dto/CreateAdminDto';
import { Admin } from './admin.entity';
import { AdminService } from './admin.service';
import { EditAdminDto } from './dto/EditAdminDto';
import { ValidateAdminDto } from './dto/ValidateAdminDto';
import { IValidationAdminResult } from './interfaces/IValidationAdminResult';

@Controller('admin')
export class AdminController {

    constructor(private adminService: AdminService) { }

    @MessagePattern('admin-create')
    create(data: CreateAdminDto): Promise<Admin> {
        return this.adminService.create(data);
    }

    @MessagePattern('admin-edit')
    edit(data: EditAdminDto): Promise<Admin> {
        return this.adminService.edit(data);
    }

    @MessagePattern('admin-list')
    getOne(): Promise<Admin[]> {
        return this.adminService.getList();
    }

    @MessagePattern('admin-one')
    getList(id: number): Promise<Admin> {
        return this.adminService.getOne({
            id
        });
    }

    @MessagePattern('admin-validate')
    async validate(data: ValidateAdminDto): Promise<IValidationAdminResult> {
        const result = await this.adminService.validate(data);
        return {
            isValid: result
        }
    }
}
