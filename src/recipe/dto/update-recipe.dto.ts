import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateRecipeDto {
    @IsString()
    @IsOptional()
    @MaxLength(100)
    title!: string;

    @IsString()
    @IsOptional()
    @MaxLength(500)
    description!: string;
}