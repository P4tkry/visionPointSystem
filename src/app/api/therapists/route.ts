import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { cleanupOrphanTherapistProfiles } from "@/lib/therapists";

const devTherapistEmail =
  process.env.THERAPIST_EMAIL || "therapist@visionpoint.local";
const devTherapistPassword =
  process.env.THERAPIST_PASSWORD || "therapist123!";
const devTherapistFirstName =
  process.env.THERAPIST_FIRST_NAME || "Alicja";
const devTherapistLastName =
  process.env.THERAPIST_LAST_NAME || "Nowak";
const devTherapistSpecialization =
  process.env.THERAPIST_SPECIALIZATION || "Komunikacja w zwiazku";

async function ensureDevTherapist() {
  const existingProfile = await prisma.therapistProfile.findFirst();
  if (existingProfile) {
    return;
  }

  const passwordHash = await hashPassword(devTherapistPassword);
  const user = await prisma.user.upsert({
    where: { email: devTherapistEmail },
    create: {
      email: devTherapistEmail,
      passwordHash,
      firstName: devTherapistFirstName,
      lastName: devTherapistLastName,
      role: "THERAPIST",
    },
    update: {
      role: "THERAPIST",
    },
  });

  await prisma.therapistProfile.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      specialization: devTherapistSpecialization,
      bio: "Pomagam odnalezc spokoj w relacjach i budowac bezpieczna komunikacje.",
    },
    update: {
      specialization: devTherapistSpecialization,
      bio: "Pomagam odnalezc spokoj w relacjach i budowac bezpieczna komunikacje.",
    },
  });
}

export async function GET() {
  if (process.env.NODE_ENV !== "production") {
    await cleanupOrphanTherapistProfiles();
    await ensureDevTherapist();
  }

  const therapists = await prisma.therapistProfile.findMany({
    where: {
      user: {
        role: "THERAPIST",
      },
    },
    include: {
      user: true,
    },
  });

  return NextResponse.json(
    {
      therapists: therapists.map((profile) => ({
        id: profile.userId,
        firstName: profile.user.firstName,
        lastName: profile.user.lastName,
        specialization: profile.specialization,
        bio: profile.bio,
      })),
    },
    { status: 200 }
  );
}
