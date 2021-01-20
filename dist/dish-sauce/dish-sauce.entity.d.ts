import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';
export declare class DishSauce {
    id: number;
    name: string;
    isActive: boolean;
    rKeeperId: number;
    price: number;
    place: Place;
    placeId: number;
    brandId: number;
    brand: Brand;
}
