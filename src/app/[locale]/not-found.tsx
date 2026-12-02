import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
        404
      </p>
      <h1 className="font-display text-5xl leading-tight">
        Sayfa bulunamadı
        <span className="mt-2 block text-3xl text-ink-soft">Page not found</span>
      </h1>
      <p className="max-w-md text-sm text-ink-soft">
        Aradığınız sayfa taşınmış olabilir. Aşağıdan ana sayfaya dönebilirsiniz.
      </p>
      <div className="flex gap-3">
        <Link
          href="/tr"
          className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition hover:bg-accent"
        >
          Türkçe
        </Link>
        <Link
          href="/en"
          className="rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-accent hover:text-accent"
        >
          English
        </Link>
      </div>
    </div>
  );
}
