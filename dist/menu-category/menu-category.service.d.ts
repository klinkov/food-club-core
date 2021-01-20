import { DeleteResult } from 'typeorm';
import { MenuCategoryRepository } from './menu-category.repository';
import { CreateCategoryDto } from './dto/CreateCategoryDto';
import { EditCategoryDto } from './dto/EditCategoryDto';
import { MenuCategory } from './menu-category.entity';
export declare class MenuCategoryService {
    private menuCategoryRepository;
    constructor(menuCategoryRepository: MenuCategoryRepository);
    create(data: CreateCategoryDto): Promise<MenuCategory>;
    edit({ id, ...data }: EditCategoryDto): Promise<MenuCategory>;
    remove(id: number): Promise<DeleteResult>;
    getList(placeId: number): Promise<MenuCategory[]>;
    getOne(id: number): Promise<MenuCategory>;
}
