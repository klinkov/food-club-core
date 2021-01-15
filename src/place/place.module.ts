import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlaceService } from './place.service';
import { PlaceController } from './place.controller';
import { PlaceRepository } from './place.repository';

@Module({
  imports: [TypeOrmModule.forFeature([PlaceRepository])],
  providers: [PlaceService],
  controllers: [PlaceController]
})
export class PlaceModule {}
