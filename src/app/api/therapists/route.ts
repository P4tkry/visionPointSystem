import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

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
  const existingProfile = await prisma.therapistProfile.findFirst({
    include: { user: true },
  });

  if (existingProfile) {
    return;
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: devTherapistEmail },
  });

  if (existingUser) {
    await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        role: "THERAPIST",
        therapistProfile: {
          create: {
            specialization: devTherapistSpecialization,
            bio: "Pomagam odnalezc spokoj w relacjach i budowac bezpieczna komunikacje.",
          },
        },
      },
    });
    return;
  }

  const passwordHash = await hashPassword(devTherapistPassword);
  await prisma.user.create({
    data: {
      email: devTherapistEmail,
      passwordHash,
      firstName: devTherapistFirstName,
      lastName: devTherapistLastName,
      role: "THERAPIST",
      therapistProfile: {
        create: {
          specialization: devTherapistSpecialization,
          bio: "Pomagam odnalezc spokoj w relacjach i budowac bezpieczna komunikacje.",
        },
      },
    },
  });
}

export async function GET() {
  if (process.env.NODE_ENV !== "production") {
    await ensureDevTherapist();
  }

  const therapists = await prisma.therapistProfile.findMany({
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
