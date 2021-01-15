import { Module } from '@nestjs/common';
import { DishSauceService } from './dish-sauce.service';
import { DishSauceController } from './dish-sauce.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishSauceRepository } from './dish-sauce.repository';

@Module({
  imports: [TypeOrmModule.forFeature([DishSauceRepository])],
  providers: [DishSauceService],
  controllers: [DishSauceController]
})
export class DishSauceModule {}
