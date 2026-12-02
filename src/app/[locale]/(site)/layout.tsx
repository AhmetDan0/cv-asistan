import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCv } from "@/lib/cv-store";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const messages = getMessages(locale);
  const cv = await getCv();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        {messages.common.skipToContent}
      </a>

      <SiteHeader locale={locale} messages={messages} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter cv={cv} locale={locale} messages={messages} />
    </div>
  );
}
