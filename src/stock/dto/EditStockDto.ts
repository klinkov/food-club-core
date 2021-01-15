import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class EditStockDto {
    @IsNumber()
    id: number;

    @IsOptional()
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsOptional()
    @IsBoolean()
    isActive: boolean;

    @IsOptional()
    @IsBoolean()
    endAt: Date;

    @IsString()
    image: string;
}