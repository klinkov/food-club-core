import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeleteResult } from 'typeorm';
import { PlaceType } from './place-type.entity';
import { CreateTypeDto } from './dto/CreateTypeDto';
import { EditTypeDto } from './dto/EditTypeDto';

@Injectable()
export class PlaceTypeService {
    constructor(
        @InjectRepository(PlaceType)
        private placeTypeRepository: Repository<PlaceType>,
    ) { }

    create(data: CreateTypeDto): Promise<PlaceType> {
        const type = new PlaceType();
        type.name = data.name;
        return this.placeTypeRepository.save(type);
    }

    async edit(data: EditTypeDto): Promise<PlaceType> {
        const type = await this.placeTypeRepository.findOne({ id: data.id });
        type.name = data.name;
        return this.placeTypeRepository.save(type);
    }

    getList(): Promise<PlaceType[]> {
        return this.placeTypeRepository.find();
    }

    getOne(where: any): Promise<PlaceType> {
        return this.placeTypeRepository.findOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.placeTypeRepository.delete({ id });
    }
}
