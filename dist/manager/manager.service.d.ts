import { Manager } from './manager.entity';
import { Repository, DeleteResult } from 'typeorm';
import { CreateManagerDto } from './dto/CreateManagerDto';
import { EditManagerDto } from './dto/EditManagerDto';
export declare class ManagerService {
    private managerRepository;
    constructor(managerRepository: Repository<Manager>);
    create(data: CreateManagerDto): Promise<Manager>;
    edit(data: EditManagerDto): Promise<Manager>;
    getList(): Promise<Manager[]>;
    getOne(where: any): Promise<Manager>;
    validate(manager: Manager, password: string): boolean;
    remove(id: number): Promise<DeleteResult>;
}
