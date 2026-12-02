import { z } from "zod";

import seedJson from "@/data/cv.seed.json";

/** A string that exists in both supported locales. */
export const localizedSchema = z.object({
  tr: z.string().min(1, "Türkçe metin boş olamaz"),
  en: z.string().min(1, "İngilizce metin boş olamaz"),
});

export const cvSchema = z.object({
  name: z.string().min(1),
  title: localizedSchema,
  tagline: localizedSchema,
  about: localizedSchema,
  location: localizedSchema,
  status: localizedSchema,
  links: z.object({
    github: z.string(),
    linkedin: z.string(),
  }),
  education: z.object({
    school: z.string().min(1),
    program: localizedSchema,
    degree: localizedSchema,
    status: localizedSchema,
  }),
  skills: z.array(
    z.object({
      label: localizedSchema,
      items: z.array(z.string()),
    }),
  ),
  projects: z.array(
    z.object({
      name: localizedSchema,
      description: localizedSchema,
      stack: z.array(z.string()),
      url: z.string().optional().default(""),
    }),
  ),
  languages: z.array(
    z.object({
      name: localizedSchema,
      level: z.string(),
    }),
  ),
});

export type Localized = z.infer<typeof localizedSchema>;
export type Project = z.infer<typeof cvSchema>["projects"][number];
export type SkillGroup = z.infer<typeof cvSchema>["skills"][number];
export type CvData = z.infer<typeof cvSchema>;

/** Content used when the database is empty or unavailable. */
export const seedCv: CvData = cvSchema.parse(seedJson);

/** Picks the string for the active locale. */
export function pick(value: Localized, locale: string): string {
  return locale === "en" ? value.en : value.tr;
}
