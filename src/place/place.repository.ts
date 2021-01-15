import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './place.const';
import { Place } from './place.entity';

@EntityRepository(Place)
export class PlaceRepository extends PaginationRepository<Place> {
	joins = [
		{
		table: 'city',
		column: 'city',
		select: ['id', 'name']
	}];
	limit = LIMIT;
	allowedWhere = ['brandId'];
}
