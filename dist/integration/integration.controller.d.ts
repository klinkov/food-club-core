import { IntegrationService } from './integration.service';
export declare class IntegrationController {
    private integrationService;
    constructor(integrationService: IntegrationService);
    getSystemList(): {
        id: import("../core/constants").INTEGRATION_SYSTEM_TYPE;
        name: string;
    }[];
    integration(id: number): Promise<void>;
}
