import { IsNumber, IsString, IsBoolean, IsOptional } from "class-validator";

export class CreateDishSauceDto {
    @IsString()
    name: string;

    @IsNumber()
    price: number;

    @IsNumber()
    brandId: number;

    @IsNumber()
    @IsOptional()
    placeId: number;

    @IsBoolean()
    isActive: number;
   
}