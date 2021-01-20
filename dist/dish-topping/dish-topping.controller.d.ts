import { DeleteResult } from 'typeorm';
import { DishToppingService } from './dish-topping.service';
import { CreateDishToppingDto } from './dto/CreateDishToppingDto';
import { DishTopping } from './dish-topping.entity';
import { EditDishToppingDto } from './dto/EditDishToppingDto';
export declare class DishToppingController {
    private dishToppingService;
    constructor(dishToppingService: DishToppingService);
    createDishType(data: CreateDishToppingDto): Promise<DishTopping>;
    editDishType(data: EditDishToppingDto): Promise<DishTopping>;
    getOneDishType(where: any): Promise<DishTopping>;
    getDishType(where: any): Promise<DishTopping[]>;
    removeDishType({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
