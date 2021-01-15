import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { DeviceRepository } from './device.repository';
import { CreateDeviceDto } from './dto/CreateDeviceDto';
import { Device } from './device.entity';
import { EditDeviceDto } from './dto/EditDeviceDto';


@Injectable()
export class DeviceService {
    constructor(private deviceRepository: DeviceRepository) { }

    create(data: CreateDeviceDto): Promise<Device> {
        return this.deviceRepository.add({
            lastActiveAt: new Date(),
            ...data
        });
    }

    edit({ id, ...data }: EditDeviceDto): Promise<Device> {
        return this.deviceRepository.edit(id, data);
    }

    getList(where: any): Promise<Device[]> {
        return this.deviceRepository.find(where);
    }

    getOne(where: any): Promise<Device> {
        return this.deviceRepository.findOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.deviceRepository.delete({ id });
    }

}
