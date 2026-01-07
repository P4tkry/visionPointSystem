import { NextResponse } from "next/server";
import { getSessionCookieName } from "@/lib/session";
import { getBaseUrl } from "@/lib/redirect";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/", getBaseUrl(request)));
  response.cookies.set(getSessionCookieName(), "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/",
  });
  return response;
}
