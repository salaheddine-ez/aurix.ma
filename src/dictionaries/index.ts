import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { ar } from "./ar";

export type { Dictionary, Locale };

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
