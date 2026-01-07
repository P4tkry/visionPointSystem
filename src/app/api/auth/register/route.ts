import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import {
  createSessionToken,
  getSessionCookieName,
  getSessionMaxAgeSeconds,
} from "@/lib/session";
import { getBaseUrl } from "@/lib/redirect";

type RegisterInput = {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
};

async function getInput(request: Request): Promise<RegisterInput> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as RegisterInput;
  }

  const formData = await request.formData();
  return {
    email: formData.get("email")?.toString(),
    password: formData.get("password")?.toString(),
    firstName: formData.get("firstName")?.toString(),
    lastName: formData.get("lastName")?.toString(),
  };
}

export async function POST(request: Request) {
  const input = await getInput(request);
  const email = input.email?.trim().toLowerCase();

  if (!email || !input.password || !input.firstName || !input.lastName) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "Account already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      role: "USER",
    },
  });

  const token = await createSessionToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const response = NextResponse.redirect(
    new URL("/dashboard", getBaseUrl(request))
  );
  response.cookies.set(getSessionCookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: getSessionMaxAgeSeconds(),
    path: "/",
  });

  return response;
}
