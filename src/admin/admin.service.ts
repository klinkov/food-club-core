import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/CreateAdminDto';
import { getPasswordHash } from '../core/utils';
import { EditAdminDto } from './dto/EditAdminDto';
import { ValidateAdminDto } from './dto/ValidateAdminDto';


@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
    ) {
        this.init();
    }

    async init() {
        const adminCount = await this.adminRepository.count();
        if (!adminCount) {
            this.create({
                firstName: 'Admin',
                lastName: 'Admin',
                email: 'admin@admin.com',
                password: 'admin123'
            });
        }
    }

    create(data: CreateAdminDto): Promise<Admin> {
        const admin = new Admin();
        admin.firstName = data.firstName;
        admin.lastName = data.lastName;
        admin.password = getPasswordHash(data.password);
        admin.email = data.email;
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

    async validate(data: ValidateAdminDto): Promise<boolean> {
        const admin = await this.adminRepository.findOne({ email: data.email });
        return admin.password === getPasswordHash(data.password);
    }
}
