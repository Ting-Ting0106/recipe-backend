/*
  Warnings:

  - Added the required column `cookingTimeMinutes` to the `Recipe` table without a default value. This is not possible if the table is not empty.
  - Added the required column `difficulty` to the `Recipe` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imageUrl` to the `Recipe` table without a default value. This is not possible if the table is not empty.
  - Added the required column `servings` to the `Recipe` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Recipe` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Difficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');

-- AlterTable
ALTER TABLE "Recipe" 
ADD COLUMN     "cookingTimeMinutes" INTEGER ,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "difficulty" "Difficulty",
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "servings" INTEGER,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- Backfill existing Recipe 
UPDATE "Recipe"
SET
    "cookingTimeMinutes" = 15,
    "difficulty" = 'EASY',
    "imageUrl" = '/images/tomato-scrambled-eggs.jpg',
    "servings" = 2,
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "id" = 2;

-- Make the new columns required after backfilling
ALTER TABLE "Recipe"
ALTER COLUMN "cookingTimeMinutes" SET NOT NULL,
ALTER COLUMN "difficulty" SET NOT NULL,
ALTER COLUMN "imageUrl" SET NOT NULL,
ALTER COLUMN "servings" SET NOT NULL,
ALTER COLUMN "updatedAt" SET NOT NULL;

-- CreateTable
CREATE TABLE "CookingScenario" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "CookingScenario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MealPeriod" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "MealPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CookingAppliance" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "CookingAppliance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HealthFeature" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "HealthFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ingredient" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Ingredient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecipeStep" (
    "stepNumber" INTEGER NOT NULL,
    "recipeId" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT,

    CONSTRAINT "RecipeStep_pkey" PRIMARY KEY ("recipeId","stepNumber")
);

-- CreateTable
CREATE TABLE "RecipeIngredient" (
    "recipeId" INTEGER NOT NULL,
    "ingredientId" INTEGER NOT NULL,
    "quantity" TEXT NOT NULL,
    "unit" TEXT,

    CONSTRAINT "RecipeIngredient_pkey" PRIMARY KEY ("recipeId","ingredientId")
);

-- CreateTable
CREATE TABLE "_CookingScenarioToRecipe" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CookingScenarioToRecipe_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_MealPeriodToRecipe" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_MealPeriodToRecipe_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CookingApplianceToRecipe" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CookingApplianceToRecipe_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HealthFeatureToRecipe" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_HealthFeatureToRecipe_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "CookingScenario_name_key" ON "CookingScenario"("name");

-- CreateIndex
CREATE UNIQUE INDEX "MealPeriod_name_key" ON "MealPeriod"("name");

-- CreateIndex
CREATE UNIQUE INDEX "CookingAppliance_name_key" ON "CookingAppliance"("name");

-- CreateIndex
CREATE UNIQUE INDEX "HealthFeature_name_key" ON "HealthFeature"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Ingredient_name_key" ON "Ingredient"("name");

-- CreateIndex
CREATE INDEX "_CookingScenarioToRecipe_B_index" ON "_CookingScenarioToRecipe"("B");

-- CreateIndex
CREATE INDEX "_MealPeriodToRecipe_B_index" ON "_MealPeriodToRecipe"("B");

-- CreateIndex
CREATE INDEX "_CookingApplianceToRecipe_B_index" ON "_CookingApplianceToRecipe"("B");

-- CreateIndex
CREATE INDEX "_HealthFeatureToRecipe_B_index" ON "_HealthFeatureToRecipe"("B");

-- AddForeignKey
ALTER TABLE "RecipeStep" ADD CONSTRAINT "RecipeStep_recipeId_fkey" FOREIGN KEY ("recipeId") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RecipeIngredient" ADD CONSTRAINT "RecipeIngredient_recipeId_fkey" FOREIGN KEY ("recipeId") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RecipeIngredient" ADD CONSTRAINT "RecipeIngredient_ingredientId_fkey" FOREIGN KEY ("ingredientId") REFERENCES "Ingredient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CookingScenarioToRecipe" ADD CONSTRAINT "_CookingScenarioToRecipe_A_fkey" FOREIGN KEY ("A") REFERENCES "CookingScenario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CookingScenarioToRecipe" ADD CONSTRAINT "_CookingScenarioToRecipe_B_fkey" FOREIGN KEY ("B") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MealPeriodToRecipe" ADD CONSTRAINT "_MealPeriodToRecipe_A_fkey" FOREIGN KEY ("A") REFERENCES "MealPeriod"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MealPeriodToRecipe" ADD CONSTRAINT "_MealPeriodToRecipe_B_fkey" FOREIGN KEY ("B") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CookingApplianceToRecipe" ADD CONSTRAINT "_CookingApplianceToRecipe_A_fkey" FOREIGN KEY ("A") REFERENCES "CookingAppliance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CookingApplianceToRecipe" ADD CONSTRAINT "_CookingApplianceToRecipe_B_fkey" FOREIGN KEY ("B") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HealthFeatureToRecipe" ADD CONSTRAINT "_HealthFeatureToRecipe_A_fkey" FOREIGN KEY ("A") REFERENCES "HealthFeature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HealthFeatureToRecipe" ADD CONSTRAINT "_HealthFeatureToRecipe_B_fkey" FOREIGN KEY ("B") REFERENCES "Recipe"("id") ON DELETE CASCADE ON UPDATE CASCADE;
