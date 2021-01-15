import { IsString, IsArray } from 'class-validator';

export class CreateTypeDto {
    @IsString()
    name: string;
}