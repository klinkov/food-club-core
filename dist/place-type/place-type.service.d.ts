import { Repository, DeleteResult } from 'typeorm';
import { PlaceType } from './place-type.entity';
import { CreateTypeDto } from './dto/CreateTypeDto';
import { EditTypeDto } from './dto/EditTypeDto';
export declare class PlaceTypeService {
    private placeTypeRepository;
    constructor(placeTypeRepository: Repository<PlaceType>);
    create(data: CreateTypeDto): Promise<PlaceType>;
    edit(data: EditTypeDto): Promise<PlaceType>;
    getList(): Promise<PlaceType[]>;
    getOne(where: any): Promise<PlaceType>;
    remove(id: number): Promise<DeleteResult>;
}
