import { DishSauceRepository } from './dish-sauce.repository';
import { CreateDishSauceDto } from './dto/CreateDishSauceDto';
import { DishSauce } from './dish-sauce.entity';
import { DeleteResult } from 'typeorm';
import { EditDishSauceDto } from './dto/EditDishSauceDto';
export declare class DishSauceService {
    private dishSauceRepository;
    constructor(dishSauceRepository: DishSauceRepository);
    create(data: CreateDishSauceDto): Promise<DishSauce>;
    edit({ id, ...data }: EditDishSauceDto): Promise<DishSauce>;
    getList(where: any): Promise<DishSauce[]>;
    getOne(where: any): Promise<DishSauce>;
    remove(id: number): Promise<DeleteResult>;
}
