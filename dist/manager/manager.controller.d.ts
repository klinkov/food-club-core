import { ManagerService } from './manager.service';
import { CreateManagerDto } from './dto/CreateManagerDto';
import { Manager } from './manager.entity';
import { EditManagerDto } from './dto/EditManagerDto';
import { ValidateAdminDto } from 'src/admin/dto/ValidateAdminDto';
import { IValidationManagerResult } from './interfaces/IValidationManagerResult';
export declare class ManagerController {
    private managerService;
    constructor(managerService: ManagerService);
    create(data: CreateManagerDto): Promise<Manager>;
    edit(data: EditManagerDto): Promise<Manager>;
    getList(): Promise<Manager[]>;
    getOne({ id }: {
        id: any;
    }): Promise<Manager>;
    validate(data: ValidateAdminDto): Promise<IValidationManagerResult>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
