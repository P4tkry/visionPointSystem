import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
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
