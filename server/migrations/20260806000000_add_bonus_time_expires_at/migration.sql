-- AlterTable
-- NOTE: "Device"."bonusTimeExpiresAt" is already created by
-- 20260111002000_add_default_block_mode (table rebuild, "Device_new"), so adding it here
-- fails with "duplicate column name" on a fresh database. Kept out of the chain deliberately;
-- only the TrafficRules column below is new in this migration.
-- ALTER TABLE "Device" ADD COLUMN "bonusTimeExpiresAt" DATETIME;

-- AlterTable
ALTER TABLE "TrafficRules" ADD COLUMN "bonusTimeExpiresAt" DATETIME;
