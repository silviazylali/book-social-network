import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateBookDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    author: string;

    @IsOptional()
    @IsString()
    genre?: string;  

    @IsOptional()
    @IsString()
    description?: string;
}
