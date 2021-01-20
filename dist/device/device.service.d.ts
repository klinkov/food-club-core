import { DeleteResult } from 'typeorm';
import { DeviceRepository } from './device.repository';
import { CreateDeviceDto } from './dto/CreateDeviceDto';
import { Device } from './device.entity';
import { EditDeviceDto } from './dto/EditDeviceDto';
export declare class DeviceService {
    private deviceRepository;
    constructor(deviceRepository: DeviceRepository);
    create(data: CreateDeviceDto): Promise<Device>;
    edit({ id, ...data }: EditDeviceDto): Promise<Device>;
    getList(where: any): Promise<Device[]>;
    getOne(where: any): Promise<Device>;
    remove(id: number): Promise<DeleteResult>;
}
