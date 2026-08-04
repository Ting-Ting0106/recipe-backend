import { Body, Controller, Get, Logger, Param, Post } from '@nestjs/common';
import { RecipeService } from './recipe.service';
import type { Recipe } from './recipe.interface';
import { CreateRecipeDto } from './dto/create-recipe.dto';

@Controller('recipes')
export class RecipeController {
    constructor(private readonly recipeService: RecipeService) { }

    private readonly logger = new Logger(RecipeController.name);

    @Get()
    getRecipes(): Recipe[] {
        this.logger.log('getRecipes');
        return this.recipeService.getRecipes();
    }

    @Get(':id')
    getRecipeById(@Param('id') id: string): Recipe {
        this.logger.log(`getRecipeById: ${id}`);
        return this.recipeService.getRecipeById(id);
    }

    @Post()
    createRecipe(@Body() createRecipe: CreateRecipeDto): Recipe {
        this.logger.log(`createRecipe: ${JSON.stringify(createRecipe)}`);
        return this.recipeService.createRecipe(createRecipe);
    }
}
