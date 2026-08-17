import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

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

  @IsOptional()
  @IsString()
  @MaxLength(500)
  preparationNotes?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  tips?: string;
}
