import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { Dish } from './dish.entity';
export declare class DishRepository extends PaginationRepository<Dish> {
    joins: {
        table: string;
        column: string;
    }[];
    limit: number;
    allowedWhere: string[];
}
