// src/feedback/dto/create-feedback.dto.ts
import { IsInt, IsOptional, IsString, Min, Max } from "class-validator";

export class CreateFeedbackDto {
    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @IsString()
    @IsOptional()
    comment?: string;
}
