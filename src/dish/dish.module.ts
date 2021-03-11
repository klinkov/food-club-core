import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { DishService } from './dish.service';
import { DishController } from './dish.controller';
import { DishRepository } from './dish.repository';

@Module({
  imports: [TypeOrmModule.forFeature([DishRepository])],
  providers: [DishService],
  controllers: [DishController],
  exports: [DishService]
})
export class DishModule { }
