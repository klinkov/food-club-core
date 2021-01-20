import { ClientService } from './client.service';
import { CreateClientDto } from './dto/CreateClientDto';
import { Client } from './client.entity';
import { EditClientDto } from './dto/EditClientDto';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';
export declare class ClientController {
    private clientService;
    constructor(clientService: ClientService);
    create(data: CreateClientDto): Promise<Client>;
    edit(data: EditClientDto): Promise<Client>;
    getList(where: any): Promise<Client[]>;
    getOne(where: any): Promise<Client>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Client>>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
