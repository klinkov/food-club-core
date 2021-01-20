import { DeviceService } from './device.service';
import { CreateDeviceDto } from './dto/CreateDeviceDto';
import { EditDeviceDto } from './dto/EditDeviceDto';
import { Device } from './device.entity';
export declare class DeviceController {
    private deviceService;
    constructor(deviceService: DeviceService);
    create(data: CreateDeviceDto): Promise<Device>;
    edit(data: EditDeviceDto): Promise<Device>;
    getList(where: any): Promise<Device[]>;
    getOne(where: any): Promise<Device>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
