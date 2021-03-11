import { Controller, Get } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { INTEGRATION_SYSTEM_TYPES } from './integration.const';
import { IntegrationService } from './integration.service';

@Controller()
export class IntegrationController {

    constructor(private integrationService: IntegrationService) { }

    @MessagePattern({ cmd: 'place-integration-types' })
    getSystemList() {
        return INTEGRATION_SYSTEM_TYPES;
    }

    @MessagePattern({ cmd: 'place-integration-run' })
    async integration(id: number): Promise<void> {
        console.log('sds');
        const isSuccess = await this.integrationService.updateMenu(id);
        return;
    }

}
