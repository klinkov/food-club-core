import { IsNumber, IsString, ValidateIf, IsOptional } from "class-validator";

export class EditDishTagDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    name: string;

    @IsNumber()
    @IsOptional()
    brandId: number;

    @IsNumber()
    @IsOptional()
    placeId: number;

}