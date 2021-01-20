import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';
export declare class DishTag {
    id: number;
    name: string;
    place: Place;
    placeId: number;
    brandId: number;
    brand: Brand;
}
