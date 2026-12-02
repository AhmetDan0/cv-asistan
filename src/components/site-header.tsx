import Link from "next/link";

import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

const navItems = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "skills", href: "#skills" },
  { key: "assistant", href: "#assistant" },
] as const;

export function SiteHeader({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5">
          <span className="font-display text-2xl leading-none">AD</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft sm:inline">
            {messages.hero.eyebrow}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft transition hover:text-accent"
            >
              {messages.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher active={locale} label={messages.common.language} />
          <ThemeToggle
            toLight={messages.common.themeToLight}
            toDark={messages.common.themeToDark}
          />
        </div>
      </div>

      <nav className="flex items-center gap-6 overflow-x-auto border-t border-line/60 px-5 py-2.5 md:hidden">
        {navItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft transition hover:text-accent"
          >
            {messages.nav[item.key]}
          </a>
        ))}
      </nav>
    </header>
  );
}
