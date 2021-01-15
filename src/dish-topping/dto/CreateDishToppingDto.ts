import { IsNumber, IsString, IsBoolean, IsOptional } from "class-validator";

export class CreateDishToppingDto {
    @IsString()
    name: string;

    @IsNumber()
    price: number;

    @IsBoolean()
    isActive: boolean;

    @IsNumber()
    brandId: number;

    @IsNumber()
    @IsOptional()
    placeId: number;
   
}