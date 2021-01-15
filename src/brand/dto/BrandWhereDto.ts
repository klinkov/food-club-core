import { IsOptional, IsNumber } from "class-validator";

export class BrandWhereDto {
    @IsOptional()
    @IsNumber()
    id: number;

    @IsOptional()
    @IsNumber()
    managerId: number;
}