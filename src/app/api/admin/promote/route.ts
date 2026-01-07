import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";

type PromoteInput = {
  userId?: string;
  role?: "THERAPIST" | "ADMIN";
  specialization?: string;
  bio?: string;
};

async function getInput(request: Request): Promise<PromoteInput> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as PromoteInput;
  }

  const formData = await request.formData();
  const role = formData.get("role")?.toString() as PromoteInput["role"];
  return {
    userId: formData.get("userId")?.toString(),
    role,
    specialization: formData.get("specialization")?.toString(),
    bio: formData.get("bio")?.toString(),
  };
}

export async function POST(request: Request) {
  const token = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${getSessionCookieName()}=`))
    ?.split("=")[1];

  const session = token ? await verifySessionToken(token) : null;
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const input = await getInput(request);
  if (!input.userId || !input.role) {
    return NextResponse.json({ error: "Missing input." }, { status: 400 });
  }

  if (input.role === "THERAPIST" && !input.specialization) {
    return NextResponse.json(
      { error: "Specialization is required." },
      { status: 400 }
    );
  }

  if (input.role === "ADMIN") {
    const adminCount = await prisma.user.count({ where: { role: "ADMIN" } });
    if (adminCount > 0) {
      return NextResponse.json(
        { error: "Admin already exists." },
        { status: 409 }
      );
    }
  }

  const user = await prisma.user.findUnique({ where: { id: input.userId } });
  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  const updatedUser = await prisma.$transaction(async (tx) => {
    const updated = await tx.user.update({
      where: { id: input.userId },
      data: { role: input.role },
    });

    if (input.role === "THERAPIST") {
      await tx.therapistProfile.upsert({
        where: { userId: input.userId },
        create: {
          userId: input.userId,
          specialization: input.specialization ?? "",
          bio: input.bio,
        },
        update: {
          specialization: input.specialization ?? "",
          bio: input.bio,
        },
      });
    }

    return updated;
  });

  return NextResponse.json({ user: updatedUser }, { status: 200 });
}
