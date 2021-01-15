import { IsNumber, IsEnum, IsString } from 'class-validator';
import { OS } from '../../core/constants';

export class CreateDeviceDto {
    @IsNumber()
    clientId: number;

    @IsString()
    pushToken: string;

    @IsString()
    refreshToken: string;

    @IsEnum(OS)
    os: OS;
}