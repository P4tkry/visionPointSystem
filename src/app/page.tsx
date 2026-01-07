import Image from "next/image";
import type { IconType } from "react-icons";
import {
  FiHeart,
  FiShield,
  FiUsers,
  FiFeather,
  FiEyeOff,
} from "react-icons/fi";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[var(--color-mint)] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 -top-20 h-80 w-80 rounded-full bg-[var(--color-lavender)] opacity-80 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--color-blush)] opacity-60 blur-3xl" />

      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent)]/15 text-sm font-semibold text-[var(--color-accent-strong)]">
            VP
          </div>
          <span className="font-display text-xl tracking-tight">VisionPoint</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-[var(--color-ink-soft)] md:flex">
          <a className="transition hover:text-[var(--color-ink)]" href="#o-projekcie">
            O projekcie
          </a>
          <a className="transition hover:text-[var(--color-ink)]" href="#jak-dziala">
            Jak dziala
          </a>
          <a className="transition hover:text-[var(--color-ink)]" href="#wartosci">
            Wartosci
          </a>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <a
            className="text-sm font-semibold text-[var(--color-ink-soft)] transition hover:text-[var(--color-ink)]"
            href="/login"
          >
            Zaloguj sie
          </a>
          <a
            className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-white/70"
            href="/register"
          >
            Zaloz konto
          </a>
          <a
            className="rounded-full bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:bg-[var(--color-accent-strong)]"
            href="/chat/anonymous"
          >
            Rozpocznij chat
          </a>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-8">
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <div className="reveal">
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                Bezpieczna przestrzen bliskosci
              </p>
              <h1 className="font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
                Wylacz ekran, wlacz uczucia
              </h1>
            </div>
            <p className="reveal reveal-delay-1 max-w-xl text-lg leading-8 text-[var(--color-ink-soft)]">
              VisionPoint to nie aplikacja randkowa. To miejsce, gdzie realni
              specjalisci pomagaja budowac zdrowe, autentyczne relacje i
              przywracaja spokoj w komunikacji.
            </p>
            <div className="reveal reveal-delay-2 flex flex-wrap gap-4">
              <a
                className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:bg-black"
                href="/chat/anonymous"
              >
                Rozpocznij chat
              </a>
              <a
                className="rounded-full border border-[var(--color-border)] bg-white/70 px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:border-transparent hover:bg-[var(--color-lavender)]"
                href="#o-projekcie"
              >
                Zobacz wiecej
              </a>
            </div>
            <div className="reveal reveal-delay-3 flex flex-wrap gap-6 text-sm text-[var(--color-ink-soft)]">
              <span>Anonimowy start bez rejestracji</span>
              <span>Real-time rozmowa z terapeuta</span>
              <span>Historia czatow tylko dla zalogowanych</span>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="surface-card reveal rounded-3xl p-4">
              <Image
                src="/visionpoint-hero.svg"
                alt="Ilustracja wizji VisionPoint"
                width={640}
                height={520}
                className="h-auto w-full rounded-3xl"
                priority
              />
            </div>
            <div className="surface-card reveal rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                Czat anonimowy
              </p>
              <p className="mt-4 text-lg font-semibold text-[var(--color-ink)]">
                Rozmawiaj swobodnie, bez konta i bez historii po zakonczeniu.
              </p>
              <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
                Wybierz terapeute i otrzymaj wsparcie w bezpiecznej przestrzeni.
              </p>
            </div>
            <div className="surface-card reveal reveal-delay-1 rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                Czat zalogowany
              </p>
              <p className="mt-4 text-lg font-semibold text-[var(--color-ink)]">
                Kontynuuj rozmowy i wracaj do historii, gdy tego potrzebujesz.
              </p>
              <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
                Twoj profil daje dostep do spersonalizowanych rekomendacji.
              </p>
            </div>
          </div>
        </section>

        <section id="o-projekcie" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-card reveal rounded-3xl p-8">
            <h2 className="font-display text-3xl text-[var(--color-ink)]">
              Relacje, ktore maja znaczenie
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-ink-soft)]">
              Tworzymy miejsce, ktore skupia sie na autentycznosci, spokojnej
              rozmowie i emocjonalnym bezpieczenstwie. Bez presji, bez oceniania,
              z szacunkiem do Twojej historii.
            </p>
          </div>
          <div id="jak-dziala" className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Wybierz terapeute",
                body: "Poznaj specjalizacje i zdecyduj, kto bedzie najlepszym wsparciem.",
              },
              {
                title: "Rozpocznij rozmowe",
                body: "Czat startuje natychmiast, bez zbierania wrazliwych danych.",
              },
              {
                title: "Zadbaj o siebie",
                body: "Wracaj, kiedy potrzebujesz, z zaufaniem do swoich granic.",
              },
              {
                title: "Zaloguj sie, gdy chcesz",
                body: "Historia rozmow i personalizacja pojawiaja sie po utworzeniu konta.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="surface-card reveal reveal-delay-2 rounded-3xl p-6"
              >
                <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-ink-soft)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="wartosci" className="grid gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl text-[var(--color-ink)]">
              Wartosci VisionPoint
            </h2>
            <a
              className="rounded-full border border-[var(--color-border)] px-5 py-2 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-white/70"
              href="/chat/anonymous"
            >
              Zobacz dostepnych specjalistow
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {(
              [
                { label: "Anonimowosc", Icon: FiEyeOff },
                { label: "Poufnosc", Icon: FiShield },
                { label: "Empatia", Icon: FiHeart },
                { label: "Realni specjalisci", Icon: FiUsers },
                { label: "Prostota", Icon: FiFeather },
              ] as { label: string; Icon: IconType }[]
            ).map(({ label, Icon }) => (
              <div
                key={label}
                className="surface-card reveal reveal-delay-3 flex flex-col items-center gap-3 rounded-2xl p-5 text-center text-sm font-semibold text-[var(--color-ink)]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-2xl text-[var(--color-accent-strong)]">
                  <Icon aria-hidden="true" />
                </div>
                {label}
              </div>
            ))}
          </div>
        </section>

        <section
          id="start"
          className="surface-card reveal rounded-[32px] p-10 text-center"
        >
          <h2 className="font-display text-3xl text-[var(--color-ink)]">
            Zrob pierwszy krok w swoim tempie
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--color-ink-soft)]">
            Rozpocznij anonimowy czat lub zaloz konto, aby zachowac historie
            rozmow. Wszystko w rytmie, ktory jest dla Ciebie bezpieczny.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              className="rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              href="/chat/anonymous"
            >
              Rozpocznij chat
            </a>
            <a
              className="rounded-full border border-[var(--color-border)] bg-white/70 px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:-translate-y-0.5"
              href="/register"
            >
              Zarejestruj sie
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
