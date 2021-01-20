import { Manager } from '../manager/manager.entity';
import { Place } from '../place/place.entity';
import { DishType } from '../dish-type/dish-type.entity';
import { DishTopping } from '../dish-topping/dish-topping.entity';
import { DishSauce } from 'src/dish-sauce/dish-sauce.entity';
export declare class Brand {
    id: number;
    name: string;
    managers: Manager[];
    places: Place[];
    dishTypes: DishType[];
    dishToppings: DishTopping[];
    dishSauces: DishSauce[];
}
