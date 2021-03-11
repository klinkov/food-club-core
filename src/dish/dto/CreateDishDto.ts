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

    @IsNumber()
    price: number;

    @IsString()
    mainImage: string;

    @IsArray()
    images: string[];

    @IsNumber()
    typeId: number;

    @IsBoolean()
    @IsOptional()
    isEditEnabled: boolean;

    @IsOptional()
    @IsString()
    externalId: string;

    @IsNumber()
    placeId: number;

    @IsNumber()
    @IsOptional()
    categoryId: number;

    @IsArray()
    @IsOptional()
    toppings: number[];

    @IsArray()
    @IsOptional()
    tags: number[];

    @IsArray()
    @IsOptional()
    sauces: number[];

    @IsNumber({}, { each: true })
    @IsOptional()
    suggestions: number[];
}