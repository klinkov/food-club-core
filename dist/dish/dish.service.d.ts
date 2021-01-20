import { DeleteResult } from 'typeorm';
import { DishRepository } from './dish.repository';
import { CreateDishDto } from './dto/CreateDishDto';
import { Dish } from './dish.entity';
import { EditDishDto } from './dto/EditDishDto';
import { IWhereDishParams } from './interfaces/IWhereDishParams';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';
export declare class DishService {
    private dishRepository;
    constructor(dishRepository: DishRepository);
    create({ toppings, sauces, suggestions, tags, ...data }: CreateDishDto): Promise<Dish>;
    edit({ id, ...rest }: EditDishDto): Promise<Dish>;
    getList(where: IWhereDishParams): Promise<Dish[]>;
    getOne(id: number): Promise<Dish>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Dish>>;
    remove(id: number): Promise<DeleteResult>;
}
