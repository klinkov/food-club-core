import { IsOptional, IsNumber } from "class-validator";

export class RegionWhereDto {
    @IsOptional()
    @IsNumber()
    countryId: number;
}