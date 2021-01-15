import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './dish-type.const';
import { DishType } from './dish-type.entity';

@EntityRepository(DishType)
export class DishTypeRepository extends PaginationRepository<DishType> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['brandId'];
}
