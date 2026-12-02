import { notFound } from "next/navigation";

import { AdminEditor } from "@/components/admin/admin-editor";
import { AdminLogin } from "@/components/admin/admin-login";
import { isAuthenticated } from "@/lib/auth";
import { getCv } from "@/lib/cv-store";
import { isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "İçerik Yönetimi",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const authenticated = await isAuthenticated();
  if (!authenticated) return <AdminLogin />;

  const cv = await getCv();
  return <AdminEditor initialCv={cv} locale={locale} />;
}
