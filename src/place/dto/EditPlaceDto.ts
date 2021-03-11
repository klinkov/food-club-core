import { IsString, IsBoolean, IsEmail, IsArray, IsNumber, IsOptional } from 'class-validator';

export class EditPlaceDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    name: string;     

    @IsBoolean()
    @IsOptional()
    isActive: boolean;

    @IsBoolean()
    @IsOptional()
    isOrderAllowed: boolean;

    @IsEmail()
    @IsOptional()
    email: string;

    @IsString()
    @IsOptional()
    description: string;

    @IsString()
    @IsOptional()
    homePage: string;

    @IsNumber()
    @IsOptional()
    minimumOrderValue: number;

    @IsBoolean()
    @IsOptional()
    isDelivery: boolean;

    @IsString()
    @IsOptional()
    address: string;

    @IsNumber()
    @IsOptional()
    typeId: number;

    @IsNumber()
    @IsOptional()
    cityId: number;

    @IsNumber()
    @IsOptional()
    brandId: number;

    @IsArray()
    @IsOptional()
    coordinates: number[];

    @IsString()
    @IsOptional()
    mainImage: string;

    @IsArray()
    @IsOptional()
    images: string[];

    @IsOptional()
    @IsNumber()
    integrationType: number;
}