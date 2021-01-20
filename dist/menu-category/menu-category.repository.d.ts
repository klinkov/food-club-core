import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { MenuCategory } from './menu-category.entity';
export declare class MenuCategoryRepository extends PaginationRepository<MenuCategory> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
