import { Injectable, NotFoundException } from '@nestjs/common';
import type { Recipe } from './recipe.interface';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecipeService {
    constructor(private readonly prisma: PrismaService) { }

    getRecipes(): Promise<Recipe[]> {
        return this.prisma.recipe.findMany();
    }

    async getRecipeById(id: number): Promise<Recipe> {
        const recipe = await this.prisma.recipe.findUnique({
            where: { id },
        });

        if (!recipe) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }
        return recipe;
    }

    createRecipe(createRecipeDto: CreateRecipeDto): Promise<Recipe> {
        return this.prisma.recipe.create({
            data: {
                title: createRecipeDto.title,
                description: createRecipeDto.description
            }
        });
    }

    async updateRecipe(id: number, updateRecipeDto: UpdateRecipeDto): Promise<Recipe> {
        const recipe = await this.prisma.recipe.findUnique({
            where: { id },
        });

        if (!recipe) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }

        return this.prisma.recipe.update({
            where: { id },
            data: {
                title: updateRecipeDto.title,
                description: updateRecipeDto.description
            }
        });
    }

    async deleteRecipe(id: number): Promise<Recipe> {
        const recipe = await this.prisma.recipe.findUnique({
            where: { id },
        });

        if (!recipe) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }

        return this.prisma.recipe.delete({
            where: { id },
        });
    }
}
