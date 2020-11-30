import { IsString, IsOptional, IsNumber, IsEmail } from "class-validator";

export class EditAdminDto {
    @IsNumber()
    id: number;

    @IsOptional()
    @IsString()
    firstName: string;

    @IsOptional()
    @IsString()
    lastName: string;

    @IsEmail()
    @IsString()
    email: string;

    @IsOptional()
    @IsString()
    password: string;
}