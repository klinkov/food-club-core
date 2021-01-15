import { IsString, IsOptional } from 'class-validator';

export class CreateClientDto {
    @IsString()
    phoneNumber: string;

    @IsString()
    @IsOptional()
    firstName: string;

    @IsString()
    @IsOptional()
    lastName: string;
}