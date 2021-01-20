import { DeleteResult } from 'typeorm';
import { DishTagService } from './dish-tag.service';
import { CreateDishTagDto } from './dto/CreateDishTagDto';
import { DishTag } from './dish-tag.entity';
import { EditDishTagDto } from './dto/EditDishTagDto';
export declare class DishTagController {
    private dishTagService;
    constructor(dishTagService: DishTagService);
    createDishType(data: CreateDishTagDto): Promise<DishTag>;
    editDishType(data: EditDishTagDto): Promise<DishTag>;
    getOneDishType(where: any): Promise<DishTag>;
    getDishType(where: any): Promise<DishTag[]>;
    removeDishType({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
