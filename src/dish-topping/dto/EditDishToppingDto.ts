import { IsNumber, IsString, IsBoolean, IsOptional } from "class-validator";

export class EditDishToppingDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    name: string;

    @IsNumber()
    @IsOptional()
    price: number;

    @IsNumber()
    @IsOptional()
    brandId: number;

    @IsBoolean()
    @IsOptional()
    isActive: number;

    @IsNumber()
    @IsOptional()
    placeId: number;

}