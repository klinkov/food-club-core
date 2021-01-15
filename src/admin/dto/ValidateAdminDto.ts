import { IsString, IsEmail } from "class-validator";

export class ValidateAdminDto {
    @IsString()
    email: string;

    @IsString()
    password: string;
}