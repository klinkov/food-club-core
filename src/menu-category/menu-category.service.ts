import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MenuCategoryRepository } from './menu-category.repository';
import { CreateCategoryDto } from './dto/CreateCategoryDto';
import { EditCategoryDto } from './dto/EditCategoryDto';
import { MenuCategory } from './menu-category.entity';

@Injectable()
export class MenuCategoryService {

    constructor(private menuCategoryRepository: MenuCategoryRepository) { }

    create(data: CreateCategoryDto): Promise<MenuCategory> {
        return this.menuCategoryRepository.add(data);
    }

    async edit({ id, ...data }: EditCategoryDto): Promise<MenuCategory> {
        return this.menuCategoryRepository.edit(id, data);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.menuCategoryRepository.delete({ id });
    }

    getList(placeId: number): Promise<MenuCategory[]> {
        return this.menuCategoryRepository.find({
            where: [{
                placeId
            }, {
                placeId: null
            }]
        });
    }

    getOne(id: number): Promise<MenuCategory> {
        return this.menuCategoryRepository.findOne({ id });
    }
}
