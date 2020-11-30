import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RestaurantDocument = RestaurantType & Document;

@Schema()
export class RestaurantType {
    @Prop({ required: true })
    name: string;
}

export const RestaurantTypeSchema = SchemaFactory.createForClass(RestaurantType);