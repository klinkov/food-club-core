import { Controller, UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ClientService } from './client.service';
import { CreateClientDto } from './dto/CreateClientDto';
import { Client } from './client.entity';
import { EditClientDto } from './dto/EditClientDto';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('')
export class ClientController {

    constructor(private clientService: ClientService) { }

    @MessagePattern({ cmd: 'client-create' })
    create(data: CreateClientDto): Promise<Client> {
        return this.clientService.create(data);
    }

    @MessagePattern({ cmd: 'client-edit' })
    edit(data: EditClientDto): Promise<Client> {
        return this.clientService.edit(data);
    }

    @MessagePattern({ cmd: 'client-list' })
    getList(where: any): Promise<Client[]> {
        return this.clientService.getList(where);
    }

    @MessagePattern({ cmd: 'client-one' })
    async getOne(where: any): Promise<Client> {
        return await this.clientService.getOne(where);
    }

    @MessagePattern({ cmd: 'client-page' })
    async getPage(data: IQueryPageGet): Promise<IQueryPageResult<Client>> {
        return await this.clientService.getPage(data);
    }


    @MessagePattern({ cmd: 'client-delete' })
    async remove({ id }): Promise<void> {
        await this.clientService.remove(id);
    }
}


