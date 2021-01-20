import { Dish } from '../dish/dish.entity';
import { Place } from '../place/place.entity';
export declare class MenuCategory {
    id: number;
    name: string;
    placeId: number;
    place: Place;
    parentId: number;
    parent: MenuCategory;
    childCategories: MenuCategory[];
    dishes: Dish[];
}
