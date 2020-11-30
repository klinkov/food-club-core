import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RestaurantDocument = Restaurant & Document;

@Schema()
export class Restaurant {
    @Prop({ required: true })
    name: string;

    @Prop({ default: true })
    isActive: boolean;

    @Prop({ default: true })
    isOrderAllowed: boolean;

    @Prop({ default: true })
    isDelivery: boolean;

    @Prop()
    description: string;

    @Prop()
    homePage: string;

    @Prop()
    minimumOrderValue: number;

    @Prop()
    typeId: string;

    @Prop()
    cityId: string;

    @Prop()
    address: string;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);