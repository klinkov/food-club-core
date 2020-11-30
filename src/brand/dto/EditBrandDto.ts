import { IsNumber, IsString } from "class-validator";

export class EditBrandDto {
    @IsNumber()
    id: number;

    @IsString()
    name: string;
}