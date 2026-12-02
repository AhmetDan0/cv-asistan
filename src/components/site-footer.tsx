import { pick, type CvData } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function SiteFooter({
  cv,
  locale,
  messages,
}: {
  cv: CvData;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-2xl leading-none">{cv.name}</p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
            {pick(cv.title, locale)}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <div className="flex flex-wrap items-center gap-5 text-sm text-ink-soft">
            <a
              href={cv.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={cv.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a href="#top" className="transition hover:text-accent">
              {messages.footer.backToTop} ↑
            </a>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
            {messages.footer.madeWith}
          </p>
          <p className="font-mono text-[10px] tracking-[0.12em] text-ink-soft">
            {messages.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
