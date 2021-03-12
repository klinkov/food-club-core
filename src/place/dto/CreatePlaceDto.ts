import { IsString, IsBoolean, IsOptional, IsEmail, IsArray, IsNumber } from 'class-validator';

export class CreatePlaceDto {
    @IsString()
    name: string;

    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @IsOptional()
    @IsBoolean()
    isOrderAllowed: boolean;

    @IsOptional()
    @IsEmail()
    email: string;

    @IsString()
    description: string;

    @IsString()
    homePage: string;

    @IsOptional()
    @IsNumber()
    minimumOrderValue: number;

    @IsBoolean()
    isDelivery: boolean;

    @IsString()
    address: string;

    @IsNumber()
    typeId: number;

    @IsNumber()
    countryId: number;

    @IsNumber()
    regionId: number;

    @IsNumber()
    cityId: number;

    @IsNumber()
    brandId: number;

    @IsOptional()
    @IsNumber()
    integrationType: number;

    @IsArray()
    coordinates: number[];

    @IsOptional()
    @IsString()
    mainImage: string;

    @IsOptional()
    @IsArray()
    images: string[];
}