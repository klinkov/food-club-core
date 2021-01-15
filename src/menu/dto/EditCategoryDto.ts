import { IsOptional, IsNumber, IsString } from "class-validator";

export class EditCategoryDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    name: string;

    @IsNumber()
    @IsOptional()
    placeId: number;

    @IsOptional()
    @IsNumber()
    parentId: number;
}