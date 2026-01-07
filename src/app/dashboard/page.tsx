import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
            Twoj panel
          </p>
          <h1 className="font-display text-3xl text-[var(--color-ink)]">
            Witaj, {user?.firstName ?? "Uzytkowniku"}
          </h1>
        </div>
        <form action="/api/auth/logout" method="post">
          <button
            className="rounded-full border border-[var(--color-border)] px-5 py-2 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-white/70"
            type="submit"
          >
            Wyloguj sie
          </button>
        </form>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="surface-card rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            Twoje rozmowy
          </h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Historia czatow pojawi sie tutaj po rozpoczeciu rozmowy z terapeuta.
          </p>
        </div>
        <div className="surface-card rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            Nowa rozmowa
          </h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Wybierz specjaliste i rozpocznij bezpieczna rozmowe w czasie
            rzeczywistym.
          </p>
          <a
            className="mt-4 inline-flex rounded-full bg-[var(--color-ink)] px-5 py-2 text-sm font-semibold text-white"
            href="/chat/new"
          >
            Rozpocznij chat
          </a>
        </div>
        {(user?.role === "THERAPIST" || user?.role === "ADMIN") && (
          <div className="surface-card rounded-3xl p-6 md:col-span-2">
            <h2 className="text-lg font-semibold text-[var(--color-ink)]">
              Aktywne czaty terapeuty
            </h2>
            <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
              Przejdz do panelu terapeuty, aby zobaczyc aktywne rozmowy.
            </p>
            <a
              className="mt-4 inline-flex rounded-full border border-[var(--color-border)] px-5 py-2 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-white/70"
              href="/therapist"
            >
              Zobacz aktywne czaty
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
