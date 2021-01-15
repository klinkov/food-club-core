import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './dish-topping.const';
import { DishTopping } from './dish-topping.entity';

@EntityRepository(DishTopping)
export class DishToppingRepository extends PaginationRepository<DishTopping> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['placeId', 'brandId'];
}
