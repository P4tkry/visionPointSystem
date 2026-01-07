import { NextResponse } from "next/server";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${getSessionCookieName()}=`));
  const token = match?.split("=")[1];

  if (!token) {
    return NextResponse.json({ session: null }, { status: 200 });
  }

  const session = await verifySessionToken(token);
  return NextResponse.json({ session }, { status: 200 });
}
