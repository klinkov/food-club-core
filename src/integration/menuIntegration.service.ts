import { Injectable } from '@nestjs/common';
import { IMenuIntegrationDataResult } from './interfaces/IMenuIntegrationDataResult';
import { DishService } from 'src/dish/dish.service';
import { Dish } from 'src/dish/dish.entity';

@Injectable()
export class MenuIntegration {

    constructor(private dishService: DishService) { }

    async update(placeId: number, data: IMenuIntegrationDataResult) {
    
        if(data.dishes){
            const currentDishes = await this.dishService.getList({ placeId });

            for(const loadedDish of data.dishes){
                const dishToUpdate = await currentDishes.find((dish: Dish)=>dish.externalId === loadedDish.externalId);
                const toSave: Dish[] = [];
                if(dishToUpdate){
                    if(loadedDish.getHash() !== dishToUpdate.getHash()){
                        // toSave.push({ ...dishToUpdate, ...loadedDish })
                    }
                }
                else{
                    toSave.push(loadedDish);
                }
            }
            
        }
    }
}