import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { DishTag } from './dish-tag.entity';
export declare class DishTagRepository extends PaginationRepository<DishTag> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
