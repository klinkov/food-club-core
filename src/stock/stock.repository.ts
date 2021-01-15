import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { Stock } from './stock.entity';
import { LIMIT } from './stock.const';

@EntityRepository(Stock)
export class StockRepository extends PaginationRepository<Stock> {
	joins = [{
		table: 'place',
		column: 'place',
		select: ['id', 'name']
	}];
	limit = LIMIT;
	allowedWhere = ['placeId'];
}
