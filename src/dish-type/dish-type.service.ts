import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { DishTypeRepository } from './dish-type.repository';
import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
import { DishType } from './dish-type.entity';
import { EditDishTypeDto } from './dto/EditDishTypeDto'

@Injectable()
export class DishTypeService {

    constructor(private dishTypeRepository: DishTypeRepository){}

    create(data: CreateDishTypeDto): Promise<DishType> {
        return this.dishTypeRepository.add(data);
    }

    async edit({ id, ...data}: EditDishTypeDto): Promise<DishType> {
        return this.dishTypeRepository.edit(id, data);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.dishTypeRepository.delete({ id });
    }

    getList(brandId: number): Promise<DishType[]> {
        return this.dishTypeRepository.find({
            where: [{
                brandId
            }, {
                brandId: null
            }]
        });
    }

    getOne(id: number): Promise<DishType> {
        return this.dishTypeRepository.findOne({ id });
    }
}
