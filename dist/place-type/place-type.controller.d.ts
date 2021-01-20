import { PlaceTypeService } from './place-type.service';
import { CreateTypeDto } from './dto/CreateTypeDto';
import { PlaceType } from './place-type.entity';
import { EditTypeDto } from './dto/EditTypeDto';
export declare class PlaceTypeController {
    private placeTypeService;
    constructor(placeTypeService: PlaceTypeService);
    create(data: CreateTypeDto): Promise<PlaceType>;
    edit(data: EditTypeDto): Promise<PlaceType>;
    getList(): Promise<PlaceType[]>;
    getOne({ id }: {
        id: any;
    }): Promise<PlaceType>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
