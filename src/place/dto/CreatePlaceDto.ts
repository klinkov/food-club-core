import { IsString, IsBoolean, IsOptional, IsEmail, IsArray, IsNumber } from 'class-validator';

export class CreatePlaceDto {
    @IsString()
    name: string;

    @IsBoolean()
    isActive: boolean;

    @IsBoolean()
    isOrderAllowed: boolean;

    @IsEmail()
    email: string;

    @IsString()
    description: string;

    @IsString()
    homePage: string;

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
    // 
    @IsOptional()
    @IsNumber()
    integrationType: number;

    @IsArray()
    coordinates: number[];

    @IsString()
    mainImage: string;

    @IsArray()
    images: string[];
}