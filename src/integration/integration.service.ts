import { Injectable } from '@nestjs/common';
import { INTEGRATION_SYSTEM_TYPE } from 'src/core/constants';
import { IikoIntegrationService } from '../iiko-integration/iiko-integration.service';
import { ISystemIntegration } from './interfaces/ISystemIntegration';
import { PlaceService } from 'src/place/place.service';
import { MenuIntegration } from './menuIntegration.service';

@Injectable()
export class IntegrationService {

    constructor(
        private iikoIntegrationService: IikoIntegrationService,
        private menuIntegration: MenuIntegration,
        private placeService: PlaceService) { }

    protected getIntegrationSystemInstance(system: INTEGRATION_SYSTEM_TYPE): ISystemIntegration | null {
        switch (system) {
            case INTEGRATION_SYSTEM_TYPE.IIKO: {
                return this.iikoIntegrationService;
            }
            default: {
                return null;
            }
        }
    }

    async updateMenu(placeId: number): Promise<boolean> {
        try {
            const place = await this.placeService.getOne({ id: placeId });

            const integrationSystem: ISystemIntegration | null = this.getIntegrationSystemInstance(place.integrationType);
            if (!integrationSystem) {
                return false;
            }

            const menuData = await integrationSystem.getMenuTree();

            await this.menuIntegration.update(placeId, menuData);

            return true;
        }
        catch (err) {
            console.log(err);
            return false;
        }
    }
}
