import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";
import ChatRoom from "./ChatRoom";

type ChatPageProps = {
  params?: Promise<{ id?: string }>;
};

export default async function ChatPage({ params }: ChatPageProps) {
  const resolvedParams = params ? await params : undefined;
  if (!resolvedParams?.id) {
    notFound();
  }

  const chat = await prisma.chat.findUnique({
    where: { id: resolvedParams.id },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!chat) {
    notFound();
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const session = token ? await verifySessionToken(token) : null;

  const isParticipant =
    chat.userId === null
      ? !session || session.userId === chat.therapistId
      : !!session &&
        (session.userId === chat.userId || session.userId === chat.therapistId);

  if (!isParticipant) {
    return (
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6">
        <div className="surface-card rounded-3xl p-8 text-center">
          <p className="text-sm text-[var(--color-ink-soft)]">
            Nie masz dostepu do tej rozmowy.
          </p>
          <a
            className="mt-4 inline-flex rounded-full bg-[var(--color-ink)] px-6 py-2 text-sm font-semibold text-white"
            href="/"
          >
            Wroc na strone glowna
          </a>
        </div>
      </div>
    );
  }

  const initialMessages = chat.messages.map((message) => ({
    senderType: message.senderType,
    content: message.content,
    createdAt: message.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-16">
      <header>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
          Rozmowa na zywo
        </p>
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Twoj chat z terapeuta
        </h1>
      </header>
      <ChatRoom chatId={chat.id} initialMessages={initialMessages} />
    </div>
  );
}
