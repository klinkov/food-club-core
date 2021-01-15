import { Controller, UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { DeviceService } from './device.service';
import { CreateDeviceDto } from './dto/CreateDeviceDto';
import { EditDeviceDto } from './dto/EditDeviceDto';
import { Device } from './device.entity';


@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('')
export class DeviceController {

    constructor(private deviceService: DeviceService) { }

    @MessagePattern({ cmd: 'device-create' })
    create(data: CreateDeviceDto): Promise<Device> {
        return this.deviceService.create(data);
    }

    @MessagePattern({ cmd: 'device-edit' })
    edit(data: EditDeviceDto): Promise<Device> {
        return this.deviceService.edit(data);
    }

    @MessagePattern({ cmd: 'device-list' })
    getList(where: any): Promise<Device[]> {
        return this.deviceService.getList(where);
    }

    @MessagePattern({ cmd: 'device-one' })
    async getOne(where: any): Promise<Device> {
        return await this.deviceService.getOne(where);
    }

    @MessagePattern({ cmd: 'device-delete' })
    async remove({ id }): Promise<void> {
        await this.deviceService.remove(id);
    }
}


