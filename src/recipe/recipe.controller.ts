import { Body, Controller, Get, Logger, Param, ParseIntPipe, Post, Put, Delete } from '@nestjs/common';
import { RecipeService } from './recipe.service';
import type { Recipe } from './recipe.interface';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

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

    @Put(':id')
    updateRecipe(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateRecipeDto: UpdateRecipeDto,
    ): Recipe {
        this.logger.log(`updateRecipe: ${id}, ${JSON.stringify(updateRecipeDto)}`);
        return this.recipeService.updateRecipe(id, updateRecipeDto);
    }

    @Delete(':id')
    deleteRecipe(@Param('id', ParseIntPipe) id: number): Recipe {
        this.logger.log(`deleteRecipe: ${id}`);
        return this.recipeService.deleteRecipe(id);
    }
}
