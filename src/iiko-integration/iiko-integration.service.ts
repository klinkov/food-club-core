import { Injectable, HttpService } from '@nestjs/common';
import { ISystemIntegration } from '../integration/interfaces/ISystemIntegration';
import { IMenuIntegrationDataResult } from '../integration/interfaces/IMenuIntegrationDataResult';

@Injectable()
export class IikoIntegrationService implements ISystemIntegration {

    constructor(private httpService: HttpService) { }

    addOrder() {

    }

    async getMenuTree(): Promise<IMenuIntegrationDataResult> {
        return {
            categories: [],
            dishes: []
        }
    }

}
