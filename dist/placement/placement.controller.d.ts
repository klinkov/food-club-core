import { PlacementService } from './placement.service';
import { Country } from './entities/country.entity';
import { CreateCountryDto } from './dto/CreateCountryDto';
import { CreateCityDto } from './dto/CreateCityDto';
import { EditCityDto } from './dto/EditCityDto';
import { CreateRegionDto } from './dto/CreateRegionDto';
import { City } from './entities/city.entity';
import { Region } from './entities/region.entity';
import { CityWhereDto } from './dto/CityWhereDto';
import { RegionWhereDto } from './dto/RegionWhereDto';
export declare class PlacementController {
    private placementService;
    constructor(placementService: PlacementService);
    createCountry(data: CreateCountryDto): Promise<Country>;
    createRegion(data: CreateRegionDto): Promise<Region>;
    createCity(data: CreateCityDto): Promise<City>;
    editCity(data: EditCityDto): Promise<City>;
    getCityList(data: CityWhereDto): Promise<City[]>;
    getRegionList(data: RegionWhereDto): Promise<Region[]>;
    getCountryList(): Promise<Country[]>;
}
