import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ManagerService } from './manager.service';
import { CreateManagerDto } from './dto/CreateManagerDto';
import { Manager } from './manager.entity';
import { EditManagerDto } from './dto/EditManagerDto';

@Controller('manager')
export class ManagerController {
    constructor(private managerService: ManagerService) { }

    @MessagePattern('manager-create')
    create(data: CreateManagerDto): Promise<Manager> {
        return this.managerService.create(data);
    }

    @MessagePattern('manager-edit')
    edit(data: EditManagerDto): Promise<Manager> {
        return this.managerService.edit(data);
    }

    @MessagePattern('manager-list')
    getOne(): Promise<Manager[]> {
        return this.managerService.getList();
    }

    @MessagePattern('manager-one')
    getList(id: number): Promise<Manager> {
        return this.managerService.getOne({
            id
        });
    }
}
