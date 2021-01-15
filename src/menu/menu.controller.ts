import { Controller, UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { MenuService } from './menu.service';
import { CreateCategoryDto } from './dto/CreateCategoryDto';
import { MenuCategory } from '../menu-category/menu-category.entity';
import { EditCategoryDto } from './dto/EditCategoryDto';
import { DeleteResult } from 'typeorm';
import { CreateDishDto } from './dto/CreateDishDto';
import { EditDishDto } from './dto/EditDishDto';
import { Dish } from '../dish/dish.entity';
import { DishType } from '../dish-type/dish-type.entity';
import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
import { EditDishTypeDto } from './dto/EditDishTypeDto';
import { IWhereDishParams } from './interfaces/IWhereDishParams';

@Controller('menu')
@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
export class MenuController {
    constructor(private menuService: MenuService) { }

    // @MessagePattern({ cmd: 'menu-category-create' })
    // createCategory(data: CreateCategoryDto): Promise<MenuCategory> {
    //     return this.menuService.createCategory(data);
    // }

    // @MessagePattern({ cmd: 'menu-category-edit' })
    // editCategory(data: EditCategoryDto): Promise<MenuCategory> {
    //     return this.menuService.editCategory(data);
    // }

    // @MessagePattern({ cmd: 'menu-category-list' })
    // getMenuCategoryList({ restaurantId }): Promise<MenuCategory[]> {
    //     return this.menuService.getListMenuCategory(restaurantId);
    // }

    // @MessagePattern({ cmd: 'menu-category-one' })
    // getOneMenuCategory({ id }): Promise<MenuCategory> {
    //     return this.menuService.getOneMenuCategory(id);
    // }

    // @MessagePattern({ cmd: 'menu-category-remove' })
    // async removeCategory({ id }): Promise<DeleteResult> {
    //     const result = await this.menuService.removeCategory(id);
    //     return result;
    // }

    // @MessagePattern({ cmd: 'menu-dish-create' })
    // createDish(data: CreateDishDto): Promise<Dish> {
    //     return this.menuService.createDish(data);
    // }

    // @MessagePattern({ cmd: 'menu-dish-list' })
    // getList(data: IWhereDishParams): Promise<Dish[]> {
    //     return this.menuService.getDishList(data);
    // }

    // @MessagePattern({ cmd: 'menu-dish-one' })
    // getOneDish({ id }): Promise<Dish> {
    //     return this.menuService.getOneDish(id);
    // }

    // @MessagePattern({ cmd: 'menu-dish-edit' })
    // editDish(data: EditDishDto): Promise<Dish> {
    //     return this.menuService.editDish(data);
    // }

    // @MessagePattern({ cmd: 'menu-dish-remove' })
    // removeDish({ id }): Promise<DeleteResult> {
    //     return this.menuService.removeDish(id);
    // }

    // @MessagePattern({ cmd: 'menu-dish-type-create' })
    // createDishType(data: CreateDishTypeDto): Promise<DishType> {
    //     return this.menuService.createDishType(data);
    // }

    // @MessagePattern({ cmd: 'menu-dish-type-edit' })
    // editDishType(data: EditDishTypeDto): Promise<DishType> {
        
    //     return this.menuService.editDishType(data);
    // }

    // @MessagePattern({ cmd: 'menu-dish-type-one' })
    // getOneDishType({ id }): Promise<DishType> {
    //     return this.menuService.getOneDishType(id);
    // }

    // @MessagePattern({ cmd: 'menu-dish-type-list' })
    // getDishType({ brandId }): Promise<DishType[]> {
    //     return this.menuService.getDishTypeList(brandId);
    // }

    // @MessagePattern({ cmd: 'menu-dish-type-remove' })
    // removeDishType({ id }): Promise<DeleteResult> {
    //     return this.menuService.removeDishType(id);
    // }
}
