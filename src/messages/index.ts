import type { Messages } from "@/messages/tr";
import { en } from "@/messages/en";
import { tr } from "@/messages/tr";
import type { Locale } from "@/lib/i18n";

const dictionaries: Record<Locale, Messages> = { tr, en };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export type { Messages };
