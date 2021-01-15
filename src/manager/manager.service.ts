import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Manager } from './manager.entity';
import { Repository, DeleteResult } from 'typeorm';
import { CreateManagerDto } from './dto/CreateManagerDto';
import { EditManagerDto } from './dto/EditManagerDto';
import { getPasswordHash } from '../core/utils';

@Injectable()
export class ManagerService {
    constructor(
        @InjectRepository(Manager)
        private managerRepository: Repository<Manager>,
    ) {}

    create(data: CreateManagerDto): Promise<Manager> {
        const manager = new Manager();
        manager.firstName = data.firstName;
        manager.lastName = data.lastName;
        manager.email = data.email;
        manager.password = getPasswordHash(data.password);
        manager.phoneNumber = data.phoneNumber;
        return this.managerRepository.save(manager);
    }

    async edit(data: EditManagerDto): Promise<Manager> {
        const toUpdate = await this.managerRepository.findOne({ id: data.id });
        Object.assign(toUpdate, data);
        return this.managerRepository.save(toUpdate);
    }

    getList(): Promise<Manager[]> {
        return this.managerRepository.find();
    }

    getOne(where: any): Promise<Manager> {
        return this.managerRepository.findOne(where);
    }

    validate(manager: Manager, password: string): boolean {
        return manager.password === getPasswordHash(password);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.managerRepository.delete({ id });
    }
}
