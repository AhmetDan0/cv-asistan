import { notFound } from "next/navigation";

import { isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <div className="min-h-dvh bg-paper">{children}</div>;
}
