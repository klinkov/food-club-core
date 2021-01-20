import { Controller, UsePipes, UseInterceptors, ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PlaceService } from './place.service';
import { CreatePlaceDto } from './dto/CreatePlaceDto';
import { Place } from './place.entity';
import { EditPlaceDto } from './dto/EditPlaceDto';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';

@UsePipes(new ValidationPipe())
@UseInterceptors(ClassSerializerInterceptor)
@Controller('place')
export class PlaceController {

    constructor(private placeService: PlaceService) { }

    @MessagePattern({ cmd: 'place-create' })
    create(data: CreatePlaceDto): Promise<Place> {
        return this.placeService.create(data);
    }

    @MessagePattern({ cmd: 'place-edit' })
    edit(data: EditPlaceDto): Promise<Place> {
        return this.placeService.edit(data);
    }

    @MessagePattern({ cmd: 'place-list' })
    getList(where: any): Promise<Place[]> {
        console.log(where);
        return this.placeService.getList(where);
    }

    @MessagePattern({ cmd: 'place-one' })
    async getOne({ id }): Promise<Place> {
        return await this.placeService.getOne({
            id
        });
    }

    @MessagePattern({ cmd: 'place-page' })
    async getPage(data: IQueryPageGet): Promise<IQueryPageResult<Place>> {
        return await this.placeService.getPage(data);
    }

    @MessagePattern({ cmd: 'place-nearest' })
    async getNearest(coords: number[], distanceInMeters: number): Promise<void> {
        await this.placeService.getNearest(coords, distanceInMeters);
    }

    @MessagePattern({ cmd: 'place-delete' })
    async remove({ id }): Promise<void> {
        await this.placeService.remove(id);
    }

}


