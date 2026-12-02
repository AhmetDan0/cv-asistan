import { pick, type CvData } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function Hero({
  cv,
  locale,
  messages,
}: {
  cv: CvData;
  locale: Locale;
  messages: Messages;
}) {
  const [firstName, ...rest] = cv.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="rise">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft">
            <span className="h-px w-8 bg-accent" />
            {messages.hero.eyebrow} · 2026
          </p>

          <h1 className="mt-6 font-display text-[clamp(3.1rem,8.5vw,6.6rem)] leading-[0.92] tracking-[-0.02em]">
            {firstName}
            <br />
            {lastName}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {pick(cv.title, locale)}
          </p>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {pick(cv.tagline, locale)}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#assistant"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition hover:opacity-90"
            >
              {messages.hero.ctaAsk}
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M12 4v16M4 12h16" />
              </svg>
            </a>
            <SocialLink href={cv.links.github} label={messages.hero.ctaGithub} />
            <SocialLink href={cv.links.linkedin} label={messages.hero.ctaLinkedin} />
          </div>

          <p className="mt-10 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft sm:flex">
            <span className="h-8 w-px bg-line" />
            {messages.hero.scroll}
          </p>
        </div>

        <aside className="rise self-start rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-sm sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              {messages.hero.factsTitle}
            </span>
            <span className="flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
              <span className="size-1.5 rounded-full bg-accent" />
              {pick(cv.status, locale)}
            </span>
          </div>

          <dl className="mt-6 divide-y divide-line/80">
            <FactRow label={messages.hero.factLocation}>
              {pick(cv.location, locale)}
            </FactRow>
            <FactRow label={messages.hero.factEducation}>
              <span className="block">{cv.education.school}</span>
              <span className="mt-0.5 block text-sm text-ink-soft">
                {pick(cv.education.program, locale)} ·{" "}
                {pick(cv.education.status, locale)}
              </span>
            </FactRow>
            <FactRow label={messages.hero.factLanguages}>
              {cv.languages
                .map((language) => `${pick(language.name, locale)} (${language.level})`)
                .join(" · ")}
            </FactRow>
          </dl>

          <div className="mt-6 flex items-center justify-between border-t border-line/80 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
            <span>{messages.hero.factEducation}</span>
            <span>{pick(cv.education.degree, locale)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

function FactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-ink transition hover:border-accent hover:text-accent"
    >
      {label}
      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    </a>
  );
}
