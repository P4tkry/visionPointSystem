export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-6 py-16">
      <div className="surface-card w-full max-w-md rounded-3xl p-8">
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Stworz konto
        </h1>
        <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
          Podaj podstawowe dane, aby zapisac historie rozmow.
        </p>
        <form
          className="mt-6 grid gap-4"
          action="/api/auth/register"
          method="post"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-[var(--color-ink)]">
              Imie
              <input
                className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
                name="firstName"
                type="text"
                required
              />
            </label>
            <label className="grid gap-2 text-sm text-[var(--color-ink)]">
              Nazwisko
              <input
                className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
                name="lastName"
                type="text"
                required
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Email
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="email"
              type="email"
              required
            />
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Haslo
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="password"
              type="password"
              required
            />
          </label>
          <button
            className="mt-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            type="submit"
          >
            Zaloz konto
          </button>
        </form>
        <p className="mt-6 text-sm text-[var(--color-ink-soft)]">
          Masz juz konto?{" "}
          <a className="font-semibold text-[var(--color-ink)]" href="/login">
            Zaloguj sie
          </a>
        </p>
      </div>
    </div>
  );
}
