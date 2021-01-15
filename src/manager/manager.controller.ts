import { Controller,UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ManagerService } from './manager.service';
import { CreateManagerDto } from './dto/CreateManagerDto';
import { Manager } from './manager.entity';
import { EditManagerDto } from './dto/EditManagerDto';
import { ValidateAdminDto } from 'src/admin/dto/ValidateAdminDto';
import { IValidationManagerResult } from './interfaces/IValidationManagerResult';
import { classToPlain } from 'class-transformer';

@Controller('manager')
@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
export class ManagerController {
    constructor(private managerService: ManagerService) { }

    @MessagePattern({ cmd: 'manager-create' })
    create(data: CreateManagerDto): Promise<Manager> {
        return this.managerService.create(data);
    }

    @MessagePattern({ cmd: 'manager-edit' })
    edit(data: EditManagerDto): Promise<Manager> {
        return this.managerService.edit(data);
    }

    @MessagePattern({ cmd: 'manager-list' })
    getList(): Promise<Manager[]> {
        return this.managerService.getList();
    }

    @MessagePattern({ cmd: 'manager-one' })
    getOne({ id }): Promise<Manager> {
        return this.managerService.getOne({
            id
        });
    }

    @MessagePattern({ cmd: 'manager-validate' })
    async validate(data: ValidateAdminDto): Promise<IValidationManagerResult> {
        const manager = await this.managerService.getOne({ email: data.email });
        if (!manager) {
            return {
                isValid: false
            }
        }
        const result = await this.managerService.validate(manager, data.password);
        return {
            isValid: result,
            entity: classToPlain(manager)
        }
    }


    @MessagePattern({ cmd: 'manager-delete' })
    async remove({ id }): Promise<void> {
        await this.managerService.remove(id);
    }
}
