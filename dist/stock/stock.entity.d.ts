import { Place } from '../place/place.entity';
export declare class Stock {
    id: number;
    title: string;
    description: string;
    place: Place;
    placeId: number;
    image: string;
    createdAt: Date;
    endAt: Date;
    isActive: boolean;
}
