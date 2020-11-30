import { IsString, IsNumber } from "class-validator";

export class CreateRegionDto {
    @IsString()
    name: string;

    @IsNumber()
    countryId: number;
}