import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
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

@UsePipes(new ValidationPipe())
@Controller('placement')
export class PlacementController {

    constructor(private placementService: PlacementService) { }

    @MessagePattern({ cmd: 'create-country' })
    createCountry(data: CreateCountryDto): Promise<Country> {
        return this.placementService.createCountry(data);
    }

    @MessagePattern({ cmd: 'create-region' })
    createRegion(data: CreateRegionDto): Promise<Region> {
        return this.placementService.createRegion(data);
    }

    @MessagePattern({ cmd: 'create-city' })
    createCity(data: CreateCityDto): Promise<City> {
        return this.placementService.createCity(data);
    }

    @MessagePattern({ cmd: 'edit-city' })
    editCity(data: EditCityDto): Promise<City> {
        return this.placementService.editCity(data);
    }

    @MessagePattern({ cmd: 'city-list' })
    getCityList(data: CityWhereDto): Promise<City[]> {
        return this.placementService.getCityList(data);
    }

    @MessagePattern({ cmd: 'region-list' })
    getRegionList(data: RegionWhereDto): Promise<Region[]> {
        return this.placementService.getRegionList(data);
    }

    @MessagePattern({ cmd: 'country-list' })
    getCountryList(): Promise<Country[]> {
        return this.placementService.getCountryList();
    }
}
