"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        setError("Şifre hatalı.");
        return;
      }

      router.refresh();
    } catch {
      setError("Giriş yapılamadı. Lütfen tekrar deneyin.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
        Yönetim
      </p>
      <h1 className="mt-3 font-display text-4xl">İçerik girişi</h1>
      <p className="mt-2 text-sm text-ink-soft">
        CV içeriğini düzenlemek için yönetici şifresini girin.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
            Şifre
          </span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            autoFocus
            className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-accent"
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-accent">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending || password.length === 0}
          className="w-full rounded-full bg-ink px-5 py-3 text-sm text-paper transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          {pending ? "Kontrol ediliyor…" : "Giriş yap"}
        </button>
      </form>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        Şifre sunucudaki ADMIN_PASSWORD değişkeninden okunur.
      </p>
    </div>
  );
}
