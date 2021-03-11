import { Module, HttpModule } from '@nestjs/common';
import { IikoIntegrationService } from './iiko-integration.service';

@Module({
    imports: [HttpModule],
    providers: [IikoIntegrationService],
    exports: [IikoIntegrationService]
    
})
export class IikoIntegrationModule {}
