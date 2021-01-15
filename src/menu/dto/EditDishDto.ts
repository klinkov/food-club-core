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
    @IsNumber()
    rKeeperId: number;

    @IsOptional()
    @IsNumber()
    price: number;

    @IsOptional()
    @IsNumber()
    typeId: number;

    @IsOptional()
    @IsNumber()
    placeId: number;

    @IsString()
    mainImage: string;

    @IsArray()
    @IsString()
    @IsOptional()
    images: string[];

    @IsNumber()
    typeId: number;
}