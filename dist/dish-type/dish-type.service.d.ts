import { DeleteResult } from 'typeorm';
import { DishTypeRepository } from './dish-type.repository';
import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
import { DishType } from './dish-type.entity';
import { EditDishTypeDto } from './dto/EditDishTypeDto';
export declare class DishTypeService {
    private dishTypeRepository;
    constructor(dishTypeRepository: DishTypeRepository);
    create(data: CreateDishTypeDto): Promise<DishType>;
    edit({ id, ...data }: EditDishTypeDto): Promise<DishType>;
    remove(id: number): Promise<DeleteResult>;
    getList(brandId: number): Promise<DishType[]>;
    getOne(id: number): Promise<DishType>;
}
