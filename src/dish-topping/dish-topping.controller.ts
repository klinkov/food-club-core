import { Controller, ValidationPipe, UseInterceptors, UsePipes, ClassSerializerInterceptor, } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MessagePattern } from '@nestjs/microservices';
import { DishToppingService } from './dish-topping.service';
import { CreateDishToppingDto } from './dto/CreateDishToppingDto';
import { DishTopping } from './dish-topping.entity';
import { EditDishToppingDto } from './dto/EditDishToppingDto';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('dish-topping')
export class DishToppingController {
    constructor(private dishToppingService: DishToppingService) { }

    @MessagePattern({ cmd: 'menu-dish-topping-create' })
    createDishType(data: CreateDishToppingDto): Promise<DishTopping> {
        return this.dishToppingService.create(data);
    }

    @MessagePattern({ cmd: 'menu-dish-topping-edit' })
    editDishType(data: EditDishToppingDto): Promise<DishTopping> {
        return this.dishToppingService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-dish-topping-one' })
    getOneDishType(where: any): Promise<DishTopping> {
        return this.dishToppingService.getOne(where);
    }

    @MessagePattern({ cmd: 'menu-dish-topping-list' })
    getDishType(where: any): Promise<DishTopping[]> {
        return this.dishToppingService.getList(where);
    }

    @MessagePattern({ cmd: 'menu-dish-topping-remove' })
    removeDishType({ id }): Promise<DeleteResult> {
        return this.dishToppingService.remove(id);
    }
}
