import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { LIMIT } from './menu-category.const';
import { MenuCategory } from './menu-category.entity';

@EntityRepository(MenuCategory)
export class MenuCategoryRepository extends PaginationRepository<MenuCategory> {
	joins = [];
	limit = LIMIT;
	allowedWhere = ['placeId'];
}
