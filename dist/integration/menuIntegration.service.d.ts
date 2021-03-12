import { IMenuIntegrationDataResult } from './interfaces/IMenuIntegrationDataResult';
import { DishService } from 'src/dish/dish.service';
export declare class MenuIntegration {
    private dishService;
    constructor(dishService: DishService);
    update(placeId: number, data: IMenuIntegrationDataResult): Promise<void>;
}
