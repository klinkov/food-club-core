import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishTypeService } from './dish-type.service';
import { DishTypeController } from './dish-type.controller';
import { DishTypeRepository } from './dish-type.repository';

@Module({
  imports: [TypeOrmModule.forFeature([DishTypeRepository])],
  providers: [DishTypeService],
  controllers: [DishTypeController]
})
export class DishTypeModule {}
