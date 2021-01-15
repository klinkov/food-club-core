import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlaceTypeService } from './place-type.service';
import { PlaceTypeController } from './place-type.controller';
import { PlaceType } from './place-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlaceType])],
  providers: [PlaceTypeService],
  controllers: [PlaceTypeController]
})
export class PlaceTypeModule { }
