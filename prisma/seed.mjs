import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const adminEmail = process.env.ADMIN_EMAIL || "admin@visionpoint.local";
const adminPassword = process.env.ADMIN_PASSWORD || "admin123!";
const adminFirstName = process.env.ADMIN_FIRST_NAME || "Admin";
const adminLastName = process.env.ADMIN_LAST_NAME || "VisionPoint";

const therapistEmail =
  process.env.THERAPIST_EMAIL || "therapist@visionpoint.local";
const therapistPassword =
  process.env.THERAPIST_PASSWORD || "therapist123!";
const therapistFirstName = process.env.THERAPIST_FIRST_NAME || "Alicja";
const therapistLastName = process.env.THERAPIST_LAST_NAME || "Nowak";
const therapistSpecialization =
  process.env.THERAPIST_SPECIALIZATION || "Komunikacja w zwiazku";

async function ensureAdmin() {
  const existingAdmin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
  });

  if (existingAdmin) {
    console.log("Admin already exists. Skipping admin seed.");
    return existingAdmin;
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      passwordHash,
      firstName: adminFirstName,
      lastName: adminLastName,
      role: "ADMIN",
    },
  });

  console.log(`Admin created: ${admin.email}`);
  return admin;
}

async function ensureTherapist() {
  const existingTherapist = await prisma.user.findFirst({
    where: { role: "THERAPIST" },
  });

  if (existingTherapist) {
    console.log("Therapist already exists. Skipping therapist seed.");
    return existingTherapist;
  }

  const passwordHash = await bcrypt.hash(therapistPassword, 12);
  const therapist = await prisma.user.create({
    data: {
      email: therapistEmail,
      passwordHash,
      firstName: therapistFirstName,
      lastName: therapistLastName,
      role: "THERAPIST",
      therapistProfile: {
        create: {
          specialization: therapistSpecialization,
          bio: "Pomagam odnalezc spokoj w relacjach i budowac bezpieczna komunikacje.",
        },
      },
    },
  });

  console.log(`Therapist created: ${therapist.email}`);
  return therapist;
}

async function main() {
  await ensureAdmin();
  await ensureTherapist();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
