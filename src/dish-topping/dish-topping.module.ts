import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishToppingService } from './dish-topping.service';
import { DishToppingController } from './dish-topping.controller';
import { DishToppingRepository } from './dish-topping.repository';

@Module({
  imports: [TypeOrmModule.forFeature([DishToppingRepository])],
  providers: [DishToppingService],
  controllers: [DishToppingController]
})
export class DishToppingModule {}
