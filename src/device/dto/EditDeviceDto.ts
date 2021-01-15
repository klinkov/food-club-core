import { IsNumber, IsEnum, IsOptional, IsString } from 'class-validator';
import { OS } from '../../core/constants';

export class EditDeviceDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    pushToken: string;

    @IsString()
    @IsOptional()
    refreshToken: string;

    @IsEnum(OS)
    @IsOptional()
    os: OS;
}