import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

@Injectable()
export class PlacementService {

    constructor(
        @InjectRepository(City)
        private cityRepository: Repository<City>,
        @InjectRepository(Region)
        private regionRepository: Repository<Region>,
        @InjectRepository(Country)
        private countryRepository: Repository<Country>,
    ) { }

    createCountry({ name }: CreateCountryDto): Promise<Country> {
        const country = new Country();
        country.name = name;
        return this.countryRepository.save(country);
    }

    createRegion({ name, countryId }: CreateRegionDto): Promise<Region> {
        const region = new Region();
        region.name = name;
        region.countryId = countryId;
        return this.regionRepository.save(region);
    }

    createCity({ name, regionId }: CreateCityDto): Promise<City> {
        const city = new City();
        city.name = name;
        city.regionId = regionId;
        return this.cityRepository.save(city);
    }

    async editCity({ id, name, regionId }: EditCityDto): Promise<City> {
        const city = await this.cityRepository.findOne({ id });
        city.name = name;
        city.regionId = regionId;
        return this.cityRepository.save(city);
    }

    // async editCountry(countyId: number, name: string): Promise<Country> {
    //     const country = await this.countryRepository.findOne({ id: countyId });
    //     country.name = name;
    //     return this.countryRepository.save(country);
    // }

    // async editRegion(regionId: number, name: string, countryId): Promise<Region> {
    //     const region = await this.regionRepository.findOne({ id: regionId });
    //     region.name = name;
    //     region.countryId = countryId;
    //     return this.regionRepository.save(region);
    // }

    // async editCity(cityId: number, name: string, regionId: number): Promise<City> {
    //     const city = await this.cityRepository.findOne({ id: cityId });
    //     city.name = name;
    //     city.regionId = regionId;
    //     return this.cityRepository.save(city);
    // }

    getCountryList(): Promise<Country[]> {
        return this.countryRepository.find();
    }

    getRegionList(where: RegionWhereDto): Promise<Region[]> {
        return this.regionRepository.find(where);
    }

    getCityList(where: CityWhereDto): Promise<City[]> {
        return this.cityRepository.find(where);
    }
}
