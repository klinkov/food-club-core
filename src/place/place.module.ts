import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlaceService } from './place.service';
import { PlaceController } from './place.controller';
import { PlaceRepository } from './place.repository';
import { IntegrationModule } from 'src/integration/integration.module';

@Module({
  imports: [ forwardRef(()=> IntegrationModule), TypeOrmModule.forFeature([PlaceRepository])],
  providers: [PlaceService],
  controllers: [PlaceController],
  exports: [PlaceService]
})
export class PlaceModule { }
