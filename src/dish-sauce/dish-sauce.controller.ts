import { Controller, ValidationPipe, UseInterceptors, UsePipes, ClassSerializerInterceptor, } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MessagePattern } from '@nestjs/microservices';
import { DishSauceService } from './dish-sauce.service';
import { CreateDishSauceDto } from './dto/CreateDishSauceDto';
import { DishSauce } from './dish-sauce.entity';
import { EditDishSauceDto } from './dto/EditDishSauceDto';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('dish-topping')
export class DishSauceController {
    constructor(private dishSauceService: DishSauceService) { }

    @MessagePattern({ cmd: 'menu-dish-sauce-create' })
    createDishType(data: CreateDishSauceDto): Promise<DishSauce> {
        return this.dishSauceService.create(data);
    }

    @MessagePattern({ cmd: 'menu-dish-sauce-edit' })
    editDishType(data: EditDishSauceDto): Promise<DishSauce> {
        return this.dishSauceService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-dish-sauce-one' })
    getOneDishType(where: any): Promise<DishSauce> {
        return this.dishSauceService.getOne(where);
    }

    @MessagePattern({ cmd: 'menu-dish-sauce-list' })
    getDishType(where: any): Promise<DishSauce[]> {
        return this.dishSauceService.getList(where);
    }

    @MessagePattern({ cmd: 'menu-dish-sauce-remove' })
    removeDishType({ id }): Promise<DeleteResult> {
        return this.dishSauceService.remove(id);
    }
}
