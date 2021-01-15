import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { DishToppingRepository } from './dish-topping.repository';
import { CreateDishToppingDto } from './dto/CreateDishToppingDto';
import { DishTopping } from './dish-topping.entity';
import { EditDishToppingDto } from './dto/EditDishToppingDto';


@Injectable()
export class DishToppingService {
    constructor(private dishToppingRepository: DishToppingRepository) { }

    create(data: CreateDishToppingDto): Promise<DishTopping> {
        return this.dishToppingRepository.add(data);
    }

    edit({ id, ...data }: EditDishToppingDto): Promise<DishTopping> {
        return this.dishToppingRepository.edit(id, data);
    }

    getList(where: any): Promise<DishTopping[]> {
        let params = where;
        if (where.placeId) {
            where.placeId = [where.placeId, null]
        }
        return this.dishToppingRepository.getList(params);
    }

    getOne(where: any): Promise<DishTopping> {
        return this.dishToppingRepository.getOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.dishToppingRepository.delete({ id });
    }

}
