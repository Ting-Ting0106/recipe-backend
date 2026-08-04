import { Injectable, NotFoundException } from '@nestjs/common';
import { Recipe } from './recipe.interface';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipeService {
    private readonly recipes: Recipe[] = [
        { id: 1, title: '番茄炒蛋', description: '簡單家常料理' },
        { id: 2, title: '宮保雞丁', description: '香辣下飯料理' },
    ];

    getRecipes(): Recipe[] {
        return this.recipes;
    }

    getRecipeById(id: string): Recipe {
        const recipe = this.recipes.find(recipe => recipe.id === Number(id));
        if (!recipe) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }
        return recipe;
    }

    createRecipe(createRecipeDto: CreateRecipeDto): Recipe {
        const newRecipe: Recipe = {
            id: this.recipes.length + 1,
            title: createRecipeDto.title,
            description: createRecipeDto.description
        };

        this.recipes.push(newRecipe);

        return newRecipe;
    }

    updateRecipe(id: number, updateRecipeDto: UpdateRecipeDto): Recipe {
        const recipeIndex = this.recipes.findIndex(recipe => recipe.id === id);

        if (recipeIndex === -1) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }

        const updatedRecipe: Recipe = {
            id,
            title: updateRecipeDto.title,
            description: updateRecipeDto.description
        };

        this.recipes[recipeIndex] = updatedRecipe;
        return updatedRecipe;
    }

    deleteRecipe(id: number): Recipe {
        const recipeIndex = this.recipes.findIndex(recipe => recipe.id === id);

        if (recipeIndex === -1) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }

        const deletedRecipe = this.recipes[recipeIndex];

        this.recipes.splice(recipeIndex, 1);

        return deletedRecipe;
    }
}
