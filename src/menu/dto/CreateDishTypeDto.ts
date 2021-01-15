import { IsString } from "class-validator";

export class CreateDishTypeDto {
    @IsString()
    name: string;
}