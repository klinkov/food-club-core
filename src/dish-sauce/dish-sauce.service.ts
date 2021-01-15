import { Injectable } from '@nestjs/common';
import { DishSauceRepository } from './dish-sauce.repository';
import { CreateDishSauceDto } from './dto/CreateDishSauceDto';
import { DishSauce } from './dish-sauce.entity';
import { DeleteResult } from 'typeorm';
import { EditDishSauceDto } from './dto/EditDishSauceDto';

@Injectable()
export class DishSauceService {
    constructor(private dishSauceRepository: DishSauceRepository) { }

    create(data: CreateDishSauceDto): Promise<DishSauce> {
        return this.dishSauceRepository.add(data);
    }

    edit({ id, ...data }: EditDishSauceDto): Promise<DishSauce> {
        return this.dishSauceRepository.edit(id, data);
    }

    getList(where: any): Promise<DishSauce[]> {
        let params = where;
        if (where.placeId) {
            where.placeId = [where.placeId, null]
        }
        return this.dishSauceRepository.getList(params);
    }

    getOne(where: any): Promise<DishSauce> {
        return this.dishSauceRepository.getOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.dishSauceRepository.delete({ id });
    }

}
