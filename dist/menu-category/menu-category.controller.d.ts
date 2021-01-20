import { DeleteResult } from 'typeorm';
import { MenuCategoryService } from './menu-category.service';
import { CreateCategoryDto } from './dto/CreateCategoryDto';
import { EditCategoryDto } from './dto/EditCategoryDto';
import { MenuCategory } from './menu-category.entity';
export declare class MenuCategoryController {
    private menuCategoryService;
    constructor(menuCategoryService: MenuCategoryService);
    createCategory(data: CreateCategoryDto): Promise<MenuCategory>;
    editCategory(data: EditCategoryDto): Promise<MenuCategory>;
    getMenuCategoryList({ placeId }: {
        placeId: any;
    }): Promise<MenuCategory[]>;
    getOneMenuCategory({ id }: {
        id: any;
    }): Promise<MenuCategory>;
    removeCategory({ id }: {
        id: any;
    }): Promise<DeleteResult>;
}
