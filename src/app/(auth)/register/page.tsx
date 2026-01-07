import RegisterForm from "@/components/auth/RegisterForm";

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
        <RegisterForm />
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
