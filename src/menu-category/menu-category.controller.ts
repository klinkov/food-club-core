import { Controller, UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { DeleteResult } from 'typeorm';
import { MenuCategoryService } from './menu-category.service';
import { CreateCategoryDto } from './dto/CreateCategoryDto';
import { EditCategoryDto } from './dto/EditCategoryDto';
import { MenuCategory } from './menu-category.entity';


@Controller('menu-category')
@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
export class MenuCategoryController {

    constructor(private menuCategoryService: MenuCategoryService){}


    @MessagePattern({ cmd: 'menu-category-create' })
    createCategory(data: CreateCategoryDto): Promise<MenuCategory> {
        return this.menuCategoryService.create(data);
    }

    @MessagePattern({ cmd: 'menu-category-edit' })
    editCategory(data: EditCategoryDto): Promise<MenuCategory> {
        return this.menuCategoryService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-category-list' })
    getMenuCategoryList({ placeId }): Promise<MenuCategory[]> {
        return this.menuCategoryService.getList(placeId);
    }

    @MessagePattern({ cmd: 'menu-category-one' })
    getOneMenuCategory({ id }): Promise<MenuCategory> {
        return this.menuCategoryService.getOne(id);
    }

    @MessagePattern({ cmd: 'menu-category-remove' })
    async removeCategory({ id }): Promise<DeleteResult> {
        const result = await this.menuCategoryService.remove(id);
        return result;
    }
}
