import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";

export default async function TherapistPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    redirect("/login");
  }

  if (session.role !== "THERAPIST" && session.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const chats = await prisma.chat.findMany({
    where: {
      therapistId: session.userId,
      closedAt: null,
    },
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
    },
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-16">
      <header>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
          Panel terapeuty
        </p>
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Twoje rozmowy i wsparcie
        </h1>
      </header>
      <div className="surface-card rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-[var(--color-ink)]">
          Aktywne czaty
        </h2>
        <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
          Wejdz w rozmowe, aby odpowiedziec uzytkownikowi.
        </p>
        {chats.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--color-ink-soft)]">
            Brak aktywnych rozmow.
          </p>
        ) : (
          <div className="mt-4 grid gap-3">
            {chats.map((chat) => (
              <a
                key={chat.id}
                href={`/chat/${chat.id}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm transition hover:border-[var(--color-accent)]"
              >
                <div>
                  <p className="font-semibold text-[var(--color-ink)]">
                    {chat.user
                      ? `${chat.user.firstName} ${chat.user.lastName}`
                      : "Anonimowy uzytkownik"}
                  </p>
                  <p className="text-xs text-[var(--color-ink-soft)]">
                    {chat.user?.email ?? "Bez historii"}
                  </p>
                </div>
                <span className="text-xs text-[var(--color-ink-soft)]">
                  Start: {chat.createdAt.toLocaleString("pl-PL")}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
