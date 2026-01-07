export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-6 py-16">
      <div className="surface-card w-full max-w-md rounded-3xl p-8">
        <h1 className="font-display text-3xl text-[var(--color-ink)]">
          Witaj ponownie
        </h1>
        <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
          Zaloguj sie, aby kontynuowac rozmowy i wracac do historii.
        </p>
        <form className="mt-6 grid gap-4" action="/api/auth/login" method="post">
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Email
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="email"
              type="email"
              placeholder="twoj@email.com"
              required
            />
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-ink)]">
            Haslo
            <input
              className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
              name="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </label>
          <button
            className="mt-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            type="submit"
          >
            Zaloguj sie
          </button>
        </form>
        <p className="mt-6 text-sm text-[var(--color-ink-soft)]">
          Nie masz konta?{" "}
          <a className="font-semibold text-[var(--color-ink)]" href="/register">
            Zarejestruj sie
          </a>
        </p>
      </div>
    </div>
  );
}
