import { DeleteResult } from 'typeorm';
import { Dish } from './dish.entity';
import { CreateDishDto } from './dto/CreateDishDto';
import { DishService } from './dish.service';
import { IWhereDishParams } from './interfaces/IWhereDishParams';
import { EditDishDto } from './dto/EditDishDto';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
export declare class DishController {
    private dishService;
    constructor(dishService: DishService);
    createDish(data: CreateDishDto): Promise<Dish>;
    getList(data: IWhereDishParams): Promise<Dish[]>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Dish>>;
    getOneDish({ id }: {
        id: any;
    }): Promise<Dish>;
    editDish(data: EditDishDto): Promise<Dish>;
    removeDish({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
