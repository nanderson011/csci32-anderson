-- DropForeignKey
ALTER TABLE "Character" DROP CONSTRAINT "Character_class_id_fkey";

-- AlterTable
ALTER TABLE "Character" ADD COLUMN     "sheet_data" JSONB NOT NULL DEFAULT '{}',
ALTER COLUMN "class_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "CharacterClass"("class_id") ON DELETE SET NULL ON UPDATE CASCADE;
