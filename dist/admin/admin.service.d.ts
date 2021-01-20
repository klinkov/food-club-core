import { Repository, DeleteResult } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/CreateAdminDto';
import { EditAdminDto } from './dto/EditAdminDto';
export declare class AdminService {
    private adminRepository;
    constructor(adminRepository: Repository<Admin>);
    init(): Promise<void>;
    create(data: CreateAdminDto): Promise<Admin>;
    edit(data: EditAdminDto): Promise<Admin>;
    getList(): Promise<Admin[]>;
    getOne(where: any): Promise<Admin>;
    validate(admin: Admin, password: string): boolean;
    remove(id: number): Promise<DeleteResult>;
}
