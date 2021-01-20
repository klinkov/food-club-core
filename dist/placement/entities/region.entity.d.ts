import { Country } from './country.entity';
import { City } from './city.entity';
import { Place } from '../../place/place.entity';
export declare class Region {
    id: number;
    name: string;
    countryId: number;
    country: Country;
    cities: City[];
    places: Place[];
}
