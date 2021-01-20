import { Region } from './region.entity';
export declare class Country {
    id: number;
    name: string;
    regions: Region[];
    places: Region[];
}
