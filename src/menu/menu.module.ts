import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { MenuCategory } from '../menu-category/menu-category.entity';
import { Dish } from '../dish/dish.entity';
import { DishType } from '../dish-type/dish-type.entity';


@Module({
  // imports: [TypeOrmModule.forFeature([DishType, Dish, MenuCategory])],
  // providers: [MenuService],
  // controllers: [MenuController]
})
export class MenuModule {}
