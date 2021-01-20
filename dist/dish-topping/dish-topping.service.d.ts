import { DeleteResult } from 'typeorm';
import { DishToppingRepository } from './dish-topping.repository';
import { CreateDishToppingDto } from './dto/CreateDishToppingDto';
import { DishTopping } from './dish-topping.entity';
import { EditDishToppingDto } from './dto/EditDishToppingDto';
export declare class DishToppingService {
    private dishToppingRepository;
    constructor(dishToppingRepository: DishToppingRepository);
    create(data: CreateDishToppingDto): Promise<DishTopping>;
    edit({ id, ...data }: EditDishToppingDto): Promise<DishTopping>;
    getList(where: any): Promise<DishTopping[]>;
    getOne(where: any): Promise<DishTopping>;
    remove(id: number): Promise<DeleteResult>;
}
