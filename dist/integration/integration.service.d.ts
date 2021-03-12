import { INTEGRATION_SYSTEM_TYPE } from 'src/core/constants';
import { IikoIntegrationService } from '../iiko-integration/iiko-integration.service';
import { ISystemIntegration } from './interfaces/ISystemIntegration';
import { PlaceService } from 'src/place/place.service';
import { MenuIntegration } from './menuIntegration.service';
export declare class IntegrationService {
    private iikoIntegrationService;
    private menuIntegration;
    private placeService;
    constructor(iikoIntegrationService: IikoIntegrationService, menuIntegration: MenuIntegration, placeService: PlaceService);
    protected getIntegrationSystemInstance(system: INTEGRATION_SYSTEM_TYPE): ISystemIntegration | null;
    updateMenu(placeId: number): Promise<boolean>;
}
