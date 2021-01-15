import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './dish-sauce.const';
import { DishSauce } from './dish-sauce.entity';

@EntityRepository(DishSauce)
export class DishSauceRepository extends PaginationRepository<DishSauce> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['placeId', 'brandId'];
}
