import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuCategoryService } from './menu-category.service';
import { MenuCategoryController } from './menu-category.controller';
import { MenuCategoryRepository } from './menu-category.repository';

@Module({
  imports: [TypeOrmModule.forFeature([MenuCategoryRepository])],
  providers: [MenuCategoryService],
  controllers: [MenuCategoryController]
})
export class MenuCategoryModule {}
