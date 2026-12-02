ALTER TABLE "consultations" ADD COLUMN IF NOT EXISTS "slot_start" timestamp with time zone;
UPDATE "consultations"
SET "slot_start" = ("preferred_date"::date::timestamp + "preferred_time"::time) AT TIME ZONE 'Asia/Kolkata'
WHERE "slot_start" IS NULL;
ALTER TABLE "consultations" ALTER COLUMN "slot_start" SET NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS "consultations_slot_start_unique"
  ON "consultations" ("slot_start")
  WHERE "status" IN ('requested', 'confirmed');
