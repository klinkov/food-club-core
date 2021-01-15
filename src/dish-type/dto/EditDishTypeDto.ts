import { IsOptional, IsNumber, IsString } from "class-validator";

export class EditDishTypeDto {
    @IsNumber()
    id: number;

    @IsOptional()
    @IsString()
    name: string;
}