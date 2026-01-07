import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth";
import {
  createSessionToken,
  getSessionCookieName,
  getSessionMaxAgeSeconds,
} from "@/lib/session";
import { getBaseUrl } from "@/lib/redirect";

type LoginInput = {
  email?: string;
  password?: string;
};

async function getInput(request: Request): Promise<LoginInput> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as LoginInput;
  }

  const formData = await request.formData();
  return {
    email: formData.get("email")?.toString(),
    password: formData.get("password")?.toString(),
  };
}

export async function POST(request: Request) {
  const input = await getInput(request);
  const email = input.email?.trim().toLowerCase();

  if (!email || !input.password) {
    return NextResponse.json(
      { error: "Email and password required." },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const valid = await verifyPassword(input.password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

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
