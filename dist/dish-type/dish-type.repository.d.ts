import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { DishType } from './dish-type.entity';
export declare class DishTypeRepository extends PaginationRepository<DishType> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
