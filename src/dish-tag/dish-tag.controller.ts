import { Controller, ValidationPipe, UseInterceptors, UsePipes, ClassSerializerInterceptor, } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { MessagePattern } from '@nestjs/microservices';
import { DishTagService } from './dish-tag.service';
import { CreateDishTagDto } from './dto/CreateDishTagDto';
import { DishTag } from './dish-tag.entity';
import { EditDishTagDto } from './dto/EditDishTagDto';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('dish-tag')
export class DishTagController {
    constructor(private dishTagService: DishTagService) { }

    @MessagePattern({ cmd: 'menu-dish-tag-create' })
    createDishType(data: CreateDishTagDto): Promise<DishTag> {
        return this.dishTagService.create(data);
    }

    @MessagePattern({ cmd: 'menu-dish-tag-edit' })
    editDishType(data: EditDishTagDto): Promise<DishTag> {
        return this.dishTagService.edit(data);
    }

    @MessagePattern({ cmd: 'menu-dish-tag-one' })
    getOneDishType(where: any): Promise<DishTag> {
        return this.dishTagService.getOne(where);
    }

    @MessagePattern({ cmd: 'menu-dish-tag-list' })
    getDishType(where: any): Promise<DishTag[]> {
        return this.dishTagService.getList(where);
    }

    @MessagePattern({ cmd: 'menu-dish-tag-remove' })
    removeDishType({ id }): Promise<DeleteResult> {
        return this.dishTagService.remove(id);
    }
}
