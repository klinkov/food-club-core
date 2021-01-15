import { Injectable } from '@nestjs/common';
// import { MenuCategory } from '../menu-category/menu-category.entity';
// import { Dish } from '../dish/dish.entity';
// import { DishType } from '../dish-type/dish-type.entity';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository, DeleteResult } from 'typeorm';
// import { CreateCategoryDto } from './dto/CreateCategoryDto';
// import { EditCategoryDto } from './dto/EditCategoryDto';
// import { CreateDishDto } from './dto/CreateDishDto';
// import { EditDishDto } from './dto/EditDishDto';
// import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
// import { EditDishTypeDto } from './dto/EditDishTypeDto';
// import { IWhereDishParams } from './interfaces/IWhereDishParams';

@Injectable()
export class MenuService {
    // constructor(
    //     @InjectRepository(MenuCategory)
    //     private menuCategoryRepository: Repository<MenuCategory>,
    //     @InjectRepository(Dish)
    //     private dishRepository: Repository<Dish>,
    //     @InjectRepository(DishType)
    //     private dishTypeRepository: Repository<DishType>,
    // ) {
    //     this.initCategory();
    // }

    // async initCategory() {
    //     const count = await this.menuCategoryRepository.count();
    //     if (count == 0) {
    //         await this.createCategory({
    //             name: 'Основная',
    //             restaurantId: null,
    //             parentId: null
    //         });
    //     }
    // }

    // createCategory(data: CreateCategoryDto): Promise<MenuCategory> {
    //     const category = new MenuCategory();
    //     category.name = data.name;
    //     if (!!data.parentId) {
    //         category.parentId = data.parentId;
    //     }
    //     category.restaurantId = data.restaurantId;
    //     return this.menuCategoryRepository.save(category);
    // }

    // async editCategory(data: EditCategoryDto): Promise<MenuCategory> {
    //     const toUpdate = await this.menuCategoryRepository.findOne({ id: data.id });
    //     Object.assign(toUpdate, data);
    //     return this.menuCategoryRepository.save(toUpdate);
    // }

    // getListMenuCategory(restaurantId: number): Promise<MenuCategory[]> {
    //     return this.menuCategoryRepository.find({
    //         where: [{
    //             restaurantId
    //         }, {
    //             restaurantId: null
    //         }]
    //     });
    // }

    // getOneMenuCategory(categoryId: number): Promise<MenuCategory> {
    //     return this.menuCategoryRepository.findOne({ id: categoryId });
    // }

    // removeCategory(id: number): Promise<DeleteResult> {
    //     return this.menuCategoryRepository.delete({ id });
    // }

    // createDish(data: CreateDishDto): Promise<Dish> {
    //     const dish = new Dish();
    //     Object.assign(dish, data);
    //     return this.dishRepository.save(data);
    // }

    // async editDish(data: EditDishDto): Promise<Dish> {
    //     const toUpdate = await this.dishRepository.findOne({ id: data.id });
    //     Object.assign(toUpdate, data);
    //     return this.dishRepository.save(toUpdate);
    // }

    // getDishList(where: IWhereDishParams): Promise<Dish[]> {
    //     return this.dishRepository.find(where);
    // }

    // getOneDish(id: number): Promise<Dish> {
    //     return this.dishRepository.findOne({
    //         id
    //     });
    // }

    // removeDish(id: number): Promise<DeleteResult> {
    //     return this.dishRepository.delete({ id });
    // }

    // createDishType(data: CreateDishTypeDto): Promise<DishType> {
    //     const dishType = new DishType();
    //     Object.assign(dishType, data);
    //     return this.dishTypeRepository.save(data);
    // }

    // async editDishType(data: EditDishTypeDto): Promise<DishType> {
    //     const toUpdate = await this.dishTypeRepository.findOne({ id: data.id });
    //     Object.assign(toUpdate, data);
    //     return this.dishTypeRepository.save(toUpdate);
    // }

    // removeDishType(id: number): Promise<DeleteResult> {
    //     return this.dishTypeRepository.delete({ id });
    // }

    // getDishTypeList(brandId: number): Promise<DishType[]> {
    //     return this.dishTypeRepository.find({
    //         where: [{
    //             brandId
    //         }, {
    //             brandId: null
    //         }]
    //     });
    // }

    // getOneDishType(id: number): Promise<DishType> {
    //     return this.dishTypeRepository.findOne({ id });
    // }
}
