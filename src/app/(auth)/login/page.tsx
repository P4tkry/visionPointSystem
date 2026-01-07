import LoginForm from "@/components/auth/LoginForm";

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
        <LoginForm />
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
