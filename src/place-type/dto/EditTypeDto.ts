import { IsString, IsOptional, IsArray, IsNumber } from 'class-validator';

export class EditTypeDto {
    @IsNumber()
    id: number;

    @IsString()
    @IsOptional()
    name: string;
}