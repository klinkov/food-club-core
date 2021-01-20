import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { Client } from './client.entity';
export declare class ClientRepository extends PaginationRepository<Client> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
