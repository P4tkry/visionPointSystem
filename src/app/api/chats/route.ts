import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";
import { getBaseUrl } from "@/lib/redirect";

type ChatInput = {
  therapistId?: string;
  anonymous?: boolean | string;
};

async function getInput(request: Request): Promise<ChatInput> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as ChatInput;
  }

  const formData = await request.formData();
  return {
    therapistId: formData.get("therapistId")?.toString(),
    anonymous: formData.get("anonymous")?.toString(),
  };
}

async function getSessionFromRequest(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${getSessionCookieName()}=`));
  const token = match?.split("=")[1];
  return token ? verifySessionToken(token) : null;
}

export async function POST(request: Request) {
  const input = await getInput(request);
  const therapistId = input.therapistId?.trim();
  const anonymous =
    input.anonymous === true || input.anonymous === "true" || input.anonymous === "on";

  if (!therapistId) {
    return NextResponse.json(
      { error: "Therapist is required." },
      { status: 400 }
    );
  }

  const therapist = await prisma.user.findUnique({
    where: { id: therapistId },
  });

  if (!therapist || therapist.role !== "THERAPIST") {
    return NextResponse.json(
      { error: "Therapist not found." },
      { status: 404 }
    );
  }

  const session = await getSessionFromRequest(request);
  if (anonymous && session) {
    return NextResponse.json(
      { error: "Anonymous chat requires no active session." },
      { status: 400 }
    );
  }

  if (!anonymous && !session) {
    return NextResponse.json(
      { error: "Login required." },
      { status: 401 }
    );
  }

  const chat = await prisma.chat.create({
    data: {
      therapistId,
      userId: anonymous ? null : session?.userId ?? null,
    },
  });

  const response = NextResponse.redirect(
    new URL(`/chat/${chat.id}`, getBaseUrl(request))
  );
  return response;
}
