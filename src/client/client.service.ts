import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';
import { ClientRepository } from './client.repository';
import { Client } from './client.entity';
import { CreateClientDto} from './dto/CreateClientDto';
import { EditClientDto} from './dto/EditClientDto';

@Injectable()
export class ClientService {

    constructor(
        private clientRepository: ClientRepository
    ) { }

    create(data: CreateClientDto): Promise<Client> {
        return this.clientRepository.add(data);
    }

    async edit({ id,  ...data }: EditClientDto): Promise<Client> {
        return this.clientRepository.edit(id, {
            ...data
        });
    }

    getList(where: any): Promise<Client[]> {
        return this.clientRepository.find(where);
    }

    getOne(where: any): Promise<Client> {
        return this.clientRepository.findOne(where);
    }

    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Client>> {
        return this.clientRepository.getPage(data);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.clientRepository.delete({ id });
    }
}
