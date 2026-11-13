/*
  Warnings:

  - The values [AVAILABLE,BUSY] on the enum `DoctorStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `dayOfWeek` on the `DoctorSchedule` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `createAt` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[doctorId,date,startTime]` on the table `DoctorSchedule` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date` to the `DoctorSchedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `DoctorSchedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `MedicalRecord` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "DoctorStatus_new" AS ENUM ('ACTIVE', 'ON_LEAVE', 'INACTIVE');
ALTER TABLE "public"."Doctor" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Doctor" ALTER COLUMN "status" TYPE "DoctorStatus_new" USING ("status"::text::"DoctorStatus_new");
ALTER TYPE "DoctorStatus" RENAME TO "DoctorStatus_old";
ALTER TYPE "DoctorStatus_new" RENAME TO "DoctorStatus";
DROP TYPE "public"."DoctorStatus_old";
ALTER TABLE "Doctor" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';
COMMIT;

-- DropIndex
DROP INDEX "Appointment_doctorId_scheduledAt_idx";

-- DropIndex
DROP INDEX "Doctor_specialtyId_idx";

-- DropIndex
DROP INDEX "DoctorSchedule_doctorId_dayOfWeek_idx";

-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "durationMinutes" INTEGER NOT NULL DEFAULT 30,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "scheduledAt" SET DATA TYPE TIMESTAMPTZ(3);

-- AlterTable
ALTER TABLE "Doctor" ALTER COLUMN "status" SET DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "DoctorSchedule" DROP COLUMN "dayOfWeek",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "date" DATE NOT NULL,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "slotDurationMinutes" SET DEFAULT 30;

-- AlterTable
ALTER TABLE "MedicalRecord" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "phone",
ALTER COLUMN "birthDate" SET DATA TYPE DATE;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "createAt",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropEnum
DROP TYPE "DayOfWeek";

-- CreateIndex
CREATE INDEX "Appointment_doctorId_scheduledAt_status_idx" ON "Appointment"("doctorId", "scheduledAt", "status");

-- CreateIndex
CREATE INDEX "Doctor_specialtyId_status_idx" ON "Doctor"("specialtyId", "status");

-- CreateIndex
CREATE INDEX "DoctorSchedule_doctorId_date_isActive_idx" ON "DoctorSchedule"("doctorId", "date", "isActive");

-- CreateIndex
CREATE UNIQUE INDEX "DoctorSchedule_doctorId_date_startTime_key" ON "DoctorSchedule"("doctorId", "date", "startTime");
