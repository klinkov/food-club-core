import { IsString, IsEmail } from "class-validator";

export class ValidateAdminDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}