import { notFound } from "next/navigation";

import { AboutSection } from "@/components/about-section";
import { AssistantSection } from "@/components/assistant-section";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { getCv } from "@/lib/cv-store";
import { isLocale } from "@/lib/i18n";
import { getMessages } from "@/messages";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const cv = await getCv();
  const messages = getMessages(locale);

  return (
    <>
      <Hero cv={cv} locale={locale} messages={messages} />
      <AboutSection cv={cv} locale={locale} messages={messages} />
      <ProjectsSection cv={cv} locale={locale} messages={messages} />
      <SkillsSection cv={cv} locale={locale} messages={messages} />
      <AssistantSection locale={locale} messages={messages} />
    </>
  );
}
