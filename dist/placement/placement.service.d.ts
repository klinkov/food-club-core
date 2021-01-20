import { City } from './entities/city.entity';
import { Repository } from 'typeorm';
import { Region } from './entities/region.entity';
import { Country } from './entities/country.entity';
import { CreateCountryDto } from './dto/CreateCountryDto';
import { CreateCityDto } from './dto/CreateCityDto';
import { CreateRegionDto } from './dto/CreateRegionDto';
import { EditCityDto } from './dto/EditCityDto';
import { RegionWhereDto } from './dto/RegionWhereDto';
import { CityWhereDto } from './dto/CityWhereDto';
export declare class PlacementService {
    private cityRepository;
    private regionRepository;
    private countryRepository;
    constructor(cityRepository: Repository<City>, regionRepository: Repository<Region>, countryRepository: Repository<Country>);
    createCountry({ name }: CreateCountryDto): Promise<Country>;
    createRegion({ name, countryId }: CreateRegionDto): Promise<Region>;
    createCity({ name, regionId }: CreateCityDto): Promise<City>;
    editCity({ id, name, regionId }: EditCityDto): Promise<City>;
    getCountryList(): Promise<Country[]>;
    getRegionList(where: RegionWhereDto): Promise<Region[]>;
    getCityList(where: CityWhereDto): Promise<City[]>;
}
