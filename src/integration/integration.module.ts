import { Module, Global, HttpModule, forwardRef } from '@nestjs/common';
import { IntegrationService } from './integration.service';
import { IikoIntegrationModule } from 'src/iiko-integration/iiko-integration.module';
import { DishModule } from 'src/dish/dish.module';
import { PlaceModule } from 'src/place/place.module';
import { MenuIntegration } from './menuIntegration.service';
import { IntegrationController } from './integration.controller';

@Module({
  imports: [
    forwardRef(()=> PlaceModule),
    DishModule,
    HttpModule,
    IikoIntegrationModule
  ],
  providers: [IntegrationService, MenuIntegration],
  controllers: [IntegrationController],
  exports: [IntegrationService]
})
export class IntegrationModule { }
