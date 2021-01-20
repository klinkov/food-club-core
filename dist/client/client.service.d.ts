import { DeleteResult } from 'typeorm';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';
import { ClientRepository } from './client.repository';
import { Client } from './client.entity';
import { CreateClientDto } from './dto/CreateClientDto';
import { EditClientDto } from './dto/EditClientDto';
export declare class ClientService {
    private clientRepository;
    constructor(clientRepository: ClientRepository);
    create(data: CreateClientDto): Promise<Client>;
    edit({ id, ...data }: EditClientDto): Promise<Client>;
    getList(where: any): Promise<Client[]>;
    getOne(where: any): Promise<Client>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Client>>;
    remove(id: number): Promise<DeleteResult>;
}
