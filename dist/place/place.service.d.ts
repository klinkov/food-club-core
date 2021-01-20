import { DeleteResult } from 'typeorm';
import { Place } from './place.entity';
import { CreatePlaceDto } from './dto/CreatePlaceDto';
import { EditPlaceDto } from './dto/EditPlaceDto';
import { PlaceRepository } from './place.repository';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
export declare class PlaceService {
    private placeRepository;
    constructor(placeRepository: PlaceRepository);
    create({ coordinates, ...data }: CreatePlaceDto): Promise<Place>;
    edit({ id, coordinates, ...data }: EditPlaceDto): Promise<Place>;
    getList(where: any): Promise<Place[]>;
    getOne(where: any): Promise<Place>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Place>>;
    remove(id: number): Promise<DeleteResult>;
    getNearest(coords: number[], distanceInMeters: number): Promise<Place[]>;
}
