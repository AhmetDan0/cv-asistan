import { SectionLabel } from "@/components/section-label";
import { pick, type CvData } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function AboutSection({
  cv,
  locale,
  messages,
}: {
  cv: CvData;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <SectionLabel>{messages.sections.aboutKicker}</SectionLabel>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.01em] sm:text-5xl">
            {messages.sections.aboutTitle}
          </h2>
        </div>

        <div className="space-y-8">
          <p className="text-lg leading-relaxed text-ink-soft">
            {pick(cv.about, locale)}
          </p>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              {messages.sections.nowTitle}
            </p>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-display text-2xl leading-tight">
                  {cv.education.school}
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  {pick(cv.education.program, locale)}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {pick(cv.education.degree, locale)} ·{" "}
                  {pick(cv.education.status, locale)}
                </p>
              </div>

              <div className="sm:border-l sm:border-line sm:pl-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  {messages.hero.factLanguages}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {cv.languages.map((language) => (
                    <li key={language.name.tr} className="flex items-baseline justify-between gap-4">
                      <span>{pick(language.name, locale)}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
