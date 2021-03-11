import { IsNumber, IsString, IsArray, IsBoolean, IsOptional } from "class-validator";

export class EditDishDto {
    @IsNumber()
    id: number;;

    @IsOptional()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @IsOptional()
    @IsBoolean()
    isDelivery: boolean;

    @IsOptional()
    @IsString()
    url: string;

    @IsOptional()
    @IsNumber()
    weight: number;

    @IsOptional()
    @IsString()
    externalId: string;

    @IsOptional()
    @IsNumber()
    price: number;

    @IsOptional()
    @IsNumber()
    typeId: number;

    @IsOptional()
    @IsNumber()
    placeId: number;

    @IsNumber()
    @IsOptional()
    categoryId: number;

    @IsString()
    mainImage: string;

    @IsArray()
    @IsOptional()
    images: string[];

    @IsBoolean()
    @IsOptional()
    isEditEnabled: boolean;

    @IsNumber()
    typeId: number;

    @IsArray()
    @IsOptional()
    tags: number[];

    @IsNumber({}, { each: true })
    @IsOptional()
    toppings: number[];

    @IsNumber({}, { each: true })
    @IsOptional()
    sauces: number[];

    @IsNumber({}, { each: true })
    @IsOptional()
    suggestions: number[];
}