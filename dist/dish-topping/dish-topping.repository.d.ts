import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { DishTopping } from './dish-topping.entity';
export declare class DishToppingRepository extends PaginationRepository<DishTopping> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
