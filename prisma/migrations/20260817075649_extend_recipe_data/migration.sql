-- Add new columns as nullable so existing Recipe rows remain valid
ALTER TABLE "Recipe"
ADD COLUMN "cookingTimeMinutes" INTEGER,
ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "imageUrl" TEXT,
ADD COLUMN "preparationNotes" TEXT,
ADD COLUMN "servings" INTEGER,
ADD COLUMN "tips" TEXT,
ADD COLUMN "updatedAt" TIMESTAMP(3);

-- Backfill required fields for existing Recipe rows
UPDATE "Recipe"
SET
    "cookingTimeMinutes" = 1,
    "imageUrl" = '/images/default-recipe.jpg',
    "servings" = 1,
    "updatedAt" = CURRENT_TIMESTAMP;

-- Make the required columns non-nullable after backfilling
ALTER TABLE "Recipe"
ALTER COLUMN "cookingTimeMinutes" SET NOT NULL,
ALTER COLUMN "imageUrl" SET NOT NULL,
ALTER COLUMN "servings" SET NOT NULL,
ALTER COLUMN "updatedAt" SET NOT NULL;