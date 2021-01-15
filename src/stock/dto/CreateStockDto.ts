import { IsString, IsBoolean } from 'class-validator';

export class CreateStockDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsString()
    placeId: number;

    @IsBoolean()
    isActive: boolean;

    // @IsBoolean()
    // endAt: Date;

    @IsString()
    image: string;
}