import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateRecipeDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    description!: string;
}