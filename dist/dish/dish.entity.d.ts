import { DishType } from '../dish-type/dish-type.entity';
import { Place } from '../place/place.entity';
import { DishTopping } from 'src/dish-topping/dish-topping.entity';
import { DishSauce } from 'src/dish-sauce/dish-sauce.entity';
import { DishTag } from 'src/dish-tag/dish-tag.entity';
import { HashEntity } from 'src/core/entites/HashEntity';
export declare class Dish extends HashEntity {
    id: number;
    name: string;
    description: string;
    externalId: string;
    isActive: boolean;
    weight: number;
    price: number;
    type: DishType;
    typeId: number;
    category: DishType;
    categoryId: number;
    mainImage: string;
    images: string[];
    place: Place;
    placeId: number;
    suggestions: Dish[];
    toppings: DishTopping[];
    sauces: DishSauce[];
    tags: DishTag[];
    isEditEnabled: boolean;
    getDataToHash(): Object;
}
