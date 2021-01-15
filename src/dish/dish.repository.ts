import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './dish.const';
import { Dish } from './dish.entity';

@EntityRepository(Dish)
export class DishRepository extends PaginationRepository<Dish> {
	joins = [{
		table: 'dish-tag',
		column: 'tags'
	}, {
		table: 'dish-topping',
		column: 'toppings'
	},
	{
		table: 'dish-sauce',
		column: 'sauces'
	},
	{
		table: 'dish',
		column: 'suggestions'
	}];
	limit = LIMIT;
	allowedWhere = ['placeId', 'typeId', 'categoryId'];
}
