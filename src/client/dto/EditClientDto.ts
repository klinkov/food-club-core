import { IsString, IsNumber, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { SEX } from 'src/core/constants';

export class EditClientDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    firstName: string;

    @IsString()
    @IsOptional()
    lastName: string;

    @IsEnum(SEX)
    @IsOptional()
    sex: SEX;

    @IsBoolean()
    @IsOptional()
    isActive: boolean;
}