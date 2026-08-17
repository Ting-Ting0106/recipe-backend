import {
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsString,
    MaxLength,
    Min,
} from 'class-validator';
import { Difficulty } from '../../../generated/prisma/enums';

export class CreateRecipeDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    description!: string;

    @IsString()
    @IsNotEmpty()
    imageUrl!: string;

    @IsInt()
    @Min(1)
    servings!: number;

    @IsInt()
    @Min(1)
    cookingTimeMinutes!: number;

    @IsEnum(Difficulty)
    difficulty!: Difficulty;
}