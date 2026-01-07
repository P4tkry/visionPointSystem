import { prisma } from "@/lib/prisma";
import { cleanupOrphanTherapistProfiles } from "@/lib/therapists";

export default async function AnonymousChatPage() {
  await cleanupOrphanTherapistProfiles();
  const therapists = await prisma.therapistProfile.findMany({
    where: { user: { role: "THERAPIST" } },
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
              <a
                className="mt-5 inline-flex rounded-full bg-[var(--color-ink)] px-5 py-2 text-sm font-semibold text-white"
                href={`/chat/start?therapistId=${therapist.userId}&anonymous=true`}
              >
                Rozpocznij rozmowe
              </a>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
