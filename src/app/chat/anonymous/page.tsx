import { prisma } from "@/lib/prisma";

export default async function AnonymousChatPage() {
  const therapists = await prisma.therapistProfile.findMany({
    include: { user: true },
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <header>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
          Czat anonimowy
        </p>
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Wybierz terapeute
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--color-ink-soft)]">
          Rozmowa anonimowa nie zapisuje historii. Po zakonczeniu czatu dane
          znikaja z Twojego widoku.
        </p>
      </header>

      {therapists.length === 0 ? (
        <div className="surface-card rounded-3xl p-6">
          <p className="text-sm text-[var(--color-ink-soft)]">
            Brak dostepnych terapeutow. Wroc pozniej.
          </p>
        </div>
      ) : (
        <section className="grid gap-4 md:grid-cols-2">
          {therapists.map((therapist) => (
            <div key={therapist.userId} className="surface-card rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                {therapist.specialization}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-[var(--color-ink)]">
                {therapist.user.firstName} {therapist.user.lastName}
              </h2>
              {therapist.bio && (
                <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
                  {therapist.bio}
                </p>
              )}
              <form action="/api/chats" method="post" className="mt-5">
                <input type="hidden" name="therapistId" value={therapist.userId} />
                <input type="hidden" name="anonymous" value="true" />
                <button
                  className="rounded-full bg-[var(--color-ink)] px-5 py-2 text-sm font-semibold text-white"
                  type="submit"
                >
                  Rozpocznij rozmowe
                </button>
              </form>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
