import { IsOptional, IsNumber } from "class-validator";

export class CityWhereDto {
    @IsOptional()
    @IsNumber()
    regionId: number;
}