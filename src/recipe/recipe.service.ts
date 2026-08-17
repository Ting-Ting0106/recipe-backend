import { Injectable, NotFoundException } from '@nestjs/common';
import type { Recipe } from '../../generated/prisma/client';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecipeService {
  constructor(private readonly prisma: PrismaService) {}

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
        description: createRecipeDto.description,
        imageUrl: createRecipeDto.imageUrl,
        servings: createRecipeDto.servings,
        cookingTimeMinutes: createRecipeDto.cookingTimeMinutes,
        preparationNotes: createRecipeDto.preparationNotes,
        tips: createRecipeDto.tips,
      },
    });
  }

  async updateRecipe(
    id: number,
    updateRecipeDto: UpdateRecipeDto,
  ): Promise<Recipe> {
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
        description: updateRecipeDto.description,
        imageUrl: updateRecipeDto.imageUrl,
        servings: updateRecipeDto.servings,
        cookingTimeMinutes: updateRecipeDto.cookingTimeMinutes,
        preparationNotes: updateRecipeDto.preparationNotes,
        tips: updateRecipeDto.tips,
      },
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
