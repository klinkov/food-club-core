import { PlaceService } from './place.service';
import { CreatePlaceDto } from './dto/CreatePlaceDto';
import { Place } from './place.entity';
import { EditPlaceDto } from './dto/EditPlaceDto';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
export declare class PlaceController {
    private placeService;
    constructor(placeService: PlaceService);
    create(data: CreatePlaceDto): Promise<Place>;
    edit(data: EditPlaceDto): Promise<Place>;
    getList(where: any): Promise<Place[]>;
    getOne({ id }: {
        id: any;
    }): Promise<Place>;
    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Place>>;
    getNearest(coords: number[], distanceInMeters: number): Promise<void>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
