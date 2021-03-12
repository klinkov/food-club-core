import { HttpService } from '@nestjs/common';
import { ISystemIntegration } from '../integration/interfaces/ISystemIntegration';
import { IMenuIntegrationDataResult } from '../integration/interfaces/IMenuIntegrationDataResult';
export declare class IikoIntegrationService implements ISystemIntegration {
    private httpService;
    constructor(httpService: HttpService);
    addOrder(): void;
    getMenuTree(): Promise<IMenuIntegrationDataResult>;
}
