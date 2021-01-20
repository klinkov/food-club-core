import { DeleteResult } from 'typeorm';
import { DishSauceService } from './dish-sauce.service';
import { CreateDishSauceDto } from './dto/CreateDishSauceDto';
import { DishSauce } from './dish-sauce.entity';
import { EditDishSauceDto } from './dto/EditDishSauceDto';
export declare class DishSauceController {
    private dishSauceService;
    constructor(dishSauceService: DishSauceService);
    createDishType(data: CreateDishSauceDto): Promise<DishSauce>;
    editDishType(data: EditDishSauceDto): Promise<DishSauce>;
    getOneDishType(where: any): Promise<DishSauce>;
    getDishType(where: any): Promise<DishSauce[]>;
    removeDishType({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
