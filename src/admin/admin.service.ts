import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/CreateAdminDto';
import { getPasswordHash } from '../core/utils';
import { EditAdminDto } from './dto/EditAdminDto';


@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
    ) { }

    create(data: CreateAdminDto): Promise<Admin> {
        const admin = new Admin();
        admin.firstName = data.firstName;
        admin.lastName = data.lastName;
        admin.password = getPasswordHash(data.password);
        admin.phoneNumber = data.phoneNumber;
        return this.adminRepository.save(admin);
    }

    async edit(data: EditAdminDto): Promise<Admin> {
        const toUpdate = await this.adminRepository.findOne({ id: data.id });
        Object.assign(toUpdate, data);
        return this.adminRepository.save(toUpdate);
    }

    getList(): Promise<Admin[]> {
        return this.adminRepository.find();
    }

    getOne(where: any): Promise<Admin> {
        return this.adminRepository.findOne(where);
    }
}
