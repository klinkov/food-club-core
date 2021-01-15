import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './client.const';
import { Client } from './client.entity';

@EntityRepository(Client)
export class ClientRepository extends PaginationRepository<Client> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['phoneNumber'];
}
