import { SectionLabel } from "@/components/section-label";
import { pick, type CvData } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function SkillsSection({
  cv,
  locale,
  messages,
}: {
  cv: CvData;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section id="skills" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <SectionLabel>{messages.sections.skillsKicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.01em] sm:text-5xl">
              {messages.sections.skillsTitle}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {cv.skills.map((group) => (
              <div
                key={group.label.tr}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  {pick(group.label, locale)}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-paper px-2.5 py-1.5 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl">
              {messages.sections.journeyTitle}
            </h3>
            <p className="text-sm text-ink-soft">{messages.sections.journeyNote}</p>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {messages.journey.map((step, index) => (
              <li
                key={step.name}
                className="relative rounded-xl border border-line bg-surface p-4"
              >
                <span className="font-mono text-[10px] tracking-[0.12em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-sm font-medium">{step.name}</p>
                <p className="mt-1 text-xs text-ink-soft">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
