import { Controller, ValidationPipe, UseInterceptors, UsePipes, ClassSerializerInterceptor, } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MessagePattern } from '@nestjs/microservices';
import { Dish } from './dish.entity';
import { CreateDishDto } from './dto/CreateDishDto';
import { DishService } from './dish.service';
import { IWhereDishParams } from './interfaces/IWhereDishParams';
import { EditDishDto } from './dto/EditDishDto';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('dish')
export class DishController {

    constructor(private dishService: DishService) { }

    @MessagePattern({ cmd: 'menu-dish-create' })
    createDish(data: CreateDishDto): Promise<Dish> {
        return this.dishService.create(data);
    }

    @MessagePattern({ cmd: 'menu-dish-list' })
    getList(data: IWhereDishParams): Promise<Dish[]> {
        return this.dishService.getList(data);
    }

    @MessagePattern({ cmd: 'menu-dish-page' })
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Dish>> {
        return this.dishService.getPage(data);
    }

    @MessagePattern({ cmd: 'menu-dish-one' })
    getOneDish({ id }): Promise<Dish> {
        return this.dishService.getOne(id);
    }

    @MessagePattern({ cmd: 'menu-dish-edit' })
    editDish(data: EditDishDto): Promise<Dish> {
        return this.dishService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-dish-remove' })
    removeDish({ id }): Promise<DeleteResult> {
        return this.dishService.remove(id);
    }

}
