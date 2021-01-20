import { CreateAdminDto } from './dto/CreateAdminDto';
import { Admin } from './admin.entity';
import { AdminService } from './admin.service';
import { EditAdminDto } from './dto/EditAdminDto';
import { ValidateAdminDto } from './dto/ValidateAdminDto';
import { IValidationAdminResult } from './interfaces/IValidationAdminResult';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    create(data: CreateAdminDto): Promise<Admin>;
    edit(data: EditAdminDto): Promise<Admin>;
    getOne(): Promise<Admin[]>;
    getList({ id }: {
        id: any;
    }): Promise<Admin>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
    validate(data: ValidateAdminDto): Promise<IValidationAdminResult>;
}
