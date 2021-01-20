import { DeleteResult } from 'typeorm';
import { DishTagRepository } from './dish-tag.repository';
import { CreateDishTagDto } from './dto/CreateDishTagDto';
import { DishTag } from './dish-tag.entity';
import { EditDishTagDto } from './dto/EditDishTagDto';
export declare class DishTagService {
    private dishTagRepository;
    constructor(dishTagRepository: DishTagRepository);
    create(data: CreateDishTagDto): Promise<DishTag>;
    edit({ id, ...data }: EditDishTagDto): Promise<DishTag>;
    getList(where: any): Promise<DishTag[]>;
    getOne(where: any): Promise<DishTag>;
    remove(id: number): Promise<DeleteResult>;
}
