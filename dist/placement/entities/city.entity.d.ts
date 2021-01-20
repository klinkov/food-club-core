import { Region } from './region.entity';
import { Place } from './../../place/place.entity';
export declare class City {
    id: number;
    name: string;
    region: Region;
    regionId: number;
    places: Place[];
}
