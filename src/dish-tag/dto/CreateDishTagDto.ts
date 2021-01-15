import { IsNumber, IsString, IsOptional } from "class-validator";

export class CreateDishTagDto {
    @IsString()
    name: string;

    @IsNumber()
    brandId: number;

    @IsNumber()
    @IsOptional()
    placeId: number;
   
}