import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSessionCookieName, verifySessionToken } from "@/lib/session";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    redirect("/login");
  }

  if (session.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-16">
      <header>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
          Panel administratora
        </p>
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Zarzadzaj rolami
        </h1>
      </header>

      <div className="surface-card rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-[var(--color-ink)]">
          Promuj uzytkownika
        </h2>
        <form className="mt-4 grid gap-4" action="/api/admin/promote" method="post">
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            ID uzytkownika
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="userId"
              type="text"
              required
            />
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Rola
            <select
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="role"
              required
            >
              <option value="THERAPIST">THERAPIST</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Specjalizacja (tylko terapeuta)
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="specialization"
              type="text"
            />
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Bio (opcjonalnie)
            <textarea
              className="min-h-[90px] rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="bio"
            />
          </label>
          <button
            className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            type="submit"
          >
            Zapisz zmiane
          </button>
        </form>
      </div>
    </div>
  );
}
