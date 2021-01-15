import {
    Controller, UsePipes, ClassSerializerInterceptor,
    ValidationPipe, UseInterceptors
} from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PlaceTypeService } from './place-type.service';
import { CreateTypeDto } from './dto/CreateTypeDto';
import { PlaceType } from './place-type.entity';
import { EditTypeDto } from './dto/EditTypeDto';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('place-type')
export class PlaceTypeController {

    constructor(private placeTypeService: PlaceTypeService) { }

    @MessagePattern({ cmd: 'place-type-create' })
    create(data: CreateTypeDto): Promise<PlaceType> {
        return this.placeTypeService.create(data);
    }

    @MessagePattern({ cmd: 'place-type-edit' })
    edit(data: EditTypeDto): Promise<PlaceType> {
        return this.placeTypeService.edit(data);
    }

    @MessagePattern({ cmd: 'place-type-list' })
    getList(): Promise<PlaceType[]> {
        return this.placeTypeService.getList();
    }

    @MessagePattern({ cmd: 'place-type-one' })
    async getOne({ id }): Promise<PlaceType> {
        return await this.placeTypeService.getOne({
            id
        });
    }

    @MessagePattern({ cmd: 'place-type-delete' })
    async remove({ id }): Promise<void> {
        await this.placeTypeService.remove(id);
    }

}

