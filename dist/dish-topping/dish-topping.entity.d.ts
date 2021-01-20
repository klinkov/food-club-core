import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';
import { Dish } from 'src/dish/dish.entity';
export declare class DishTopping {
    id: number;
    name: string;
    isActive: boolean;
    rKeeperId: number;
    price: number;
    place: Place;
    placeId: number;
    brandId: number;
    brand: Brand;
    dishes: Dish;
}
