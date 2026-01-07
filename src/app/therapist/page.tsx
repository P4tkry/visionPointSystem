import { cookies } from "next/headers";
import { redirect } from "next/navigation";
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
        <p className="text-sm text-[var(--color-ink-soft)]">
          Lista aktywnych czatow pojawi sie tutaj po uruchomieniu systemu
          komunikacji w czasie rzeczywistym.
        </p>
      </div>
    </div>
  );
}
