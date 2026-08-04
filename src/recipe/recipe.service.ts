import { Injectable, NotFoundException } from '@nestjs/common';
import { Recipe } from './recipe.interface';
import { CreateRecipeDto } from './dto/create-recipe.dto';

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
}
