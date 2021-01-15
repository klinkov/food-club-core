import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DishTagService } from './dish-tag.service';
import { DishTagController } from './dish-tag.controller';
import { DishTagRepository } from './dish-tag.repository';

@Module({
  imports: [TypeOrmModule.forFeature([DishTagRepository])],
  providers: [DishTagService],
  controllers: [DishTagController]
})
export class DishTagModule {}
