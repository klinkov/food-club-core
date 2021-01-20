import { Dish } from '../dish/dish.entity';
import { Brand } from '../brand/brand.entity';
export declare class DishType {
    id: number;
    name: string;
    dishes: Dish[];
    brandId: number;
    brand: Brand;
}
