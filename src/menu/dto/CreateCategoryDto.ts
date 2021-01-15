import { IsOptional, IsNumber, IsString } from "class-validator";

export class CreateCategoryDto {
    @IsString()
    name: string;

    @IsNumber()
    placeId: number;

    @IsOptional()
    @IsNumber()
    parentId: number;
}