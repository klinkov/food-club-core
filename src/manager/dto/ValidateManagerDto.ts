import { IsString, IsEmail } from "class-validator";

export class ValidateManagerDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}