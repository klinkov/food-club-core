import { Controller, ValidationPipe, UseInterceptors, UsePipes, ClassSerializerInterceptor, } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MessagePattern } from '@nestjs/microservices';
import { CreateDishTypeDto } from './dto/CreateDishTypeDto';
import { DishTypeService } from './dish-type.service';
import { EditDishTypeDto } from './dto/EditDishTypeDto';
import { DishType } from './dish-type.entity';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('dish-type')
export class DishTypeController {

    constructor(private dishTypeService: DishTypeService){}


    @MessagePattern({ cmd: 'menu-dish-type-create' })
    createDishType(data: CreateDishTypeDto): Promise<DishType> {
        return this.dishTypeService.create(data);
    }

    @MessagePattern({ cmd: 'menu-dish-type-edit' })
    editDishType(data: EditDishTypeDto): Promise<DishType> {
        return this.dishTypeService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-dish-type-one' })
    getOneDishType({ id }): Promise<DishType> {
        return this.dishTypeService.getOne(id);
    }

    @MessagePattern({ cmd: 'menu-dish-type-list' })
    getDishType({ brandId }): Promise<DishType[]> {
        return this.dishTypeService.getList(brandId);
    }

    @MessagePattern({ cmd: 'menu-dish-type-remove' })
    removeDishType({ id }): Promise<DeleteResult> {
        return this.dishTypeService.remove(id);
    }
}
