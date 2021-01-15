import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './dish-tag.const';
import { DishTag } from './dish-tag.entity';

@EntityRepository(DishTag)
export class DishTagRepository extends PaginationRepository<DishTag> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['placeId', 'brandId'];
}
