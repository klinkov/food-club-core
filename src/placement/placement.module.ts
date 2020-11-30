import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlacementService } from './placement.service';
import { PlacementController } from './placement.controller';
import { City } from './entities/city.entity';
import { Region } from './entities/region.entity';
import { Country } from './entities/country.entity';

@Module({
  imports: [TypeOrmModule.forFeature([City, Region, Country])],
  providers: [PlacementService],
  controllers: [PlacementController]
})
export class PlacementModule { }
