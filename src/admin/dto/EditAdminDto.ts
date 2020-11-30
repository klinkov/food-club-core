import { IsString, IsOptional, IsNumber } from "class-validator";

export class EditAdminDto {
    @IsNumber()
    id: number;

    @IsOptional()
    @IsString()
    firstName: string;

    @IsOptional()
    @IsString()
    lastName: string;

    @IsOptional()
    @IsString()
    phoneNumber: string;

    @IsOptional()
    @IsString()
    password: string;
}