import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { DishSauce } from './dish-sauce.entity';
export declare class DishSauceRepository extends PaginationRepository<DishSauce> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
