import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { DishTagRepository } from './dish-tag.repository';
import { CreateDishTagDto } from './dto/CreateDishTagDto';
import { DishTag } from './dish-tag.entity';
import { EditDishTagDto } from './dto/EditDishTagDto';


@Injectable()
export class DishTagService {
    constructor(private dishTagRepository: DishTagRepository) { }

    create(data: CreateDishTagDto): Promise<DishTag> {
        return this.dishTagRepository.add(data);
    }

    edit({ id, ...data }: EditDishTagDto): Promise<DishTag> {
        return this.dishTagRepository.edit(id, data);
    }

    getList(where: any): Promise<DishTag[]> {
        let params = where;
        if (where.placeId) {
            where.placeId = [where.placeId, null]
        }
        return this.dishTagRepository.getList(params);
    }

    getOne(where: any): Promise<DishTag> {
        
        return this.dishTagRepository.getOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.dishTagRepository.delete({ id });
    }

}
