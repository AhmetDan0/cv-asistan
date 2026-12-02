"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, switchLocalePath, type Locale } from "@/lib/i18n";

export function LocaleSwitcher({
  active,
  label,
}: {
  active: Locale;
  label: string;
}) {
  const pathname = usePathname() || `/${active}`;

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-0.5 rounded-full border border-line p-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
    >
      {locales.map((locale) => {
        const isActive = locale === active;
        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale)}
            aria-current={isActive ? "true" : undefined}
            className={
              isActive
                ? "rounded-full bg-ink px-2.5 py-1 text-paper"
                : "rounded-full px-2.5 py-1 text-ink-soft transition hover:text-ink"
            }
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
