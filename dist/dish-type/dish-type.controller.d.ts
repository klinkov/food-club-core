import { DeleteResult } from 'typeorm';
import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
import { DishTypeService } from './dish-type.service';
import { EditDishTypeDto } from './dto/EditDishTypeDto';
import { DishType } from './dish-type.entity';
export declare class DishTypeController {
    private dishTypeService;
    constructor(dishTypeService: DishTypeService);
    createDishType(data: CreateDishTypeDto): Promise<DishType>;
    editDishType(data: EditDishTypeDto): Promise<DishType>;
    getOneDishType({ id }: {
        id: any;
    }): Promise<DishType>;
    getDishType({ brandId }: {
        brandId: any;
    }): Promise<DishType[]>;
    removeDishType({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
