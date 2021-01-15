import { IsOptional, IsNumber, IsString, IsBoolean, IsArray } from "class-validator";

export class CreateDishDto {
    @IsString()
    name: string;

    @IsString()
    description: string;

    @IsBoolean()
    isActive: boolean;

    @IsNumber()
    weight: number;

    @IsOptional()
    @IsNumber()
    rKeeperId: number;

    @IsNumber()
    price: number;

    @IsString()
    mainImage: string;

    @IsArray()
    @IsString()
    images: string[];

    @IsNumber()
    typeId: number;

    @IsNumber()
    placeId: number;

    @IsNumber()
    categoryId: number;
}