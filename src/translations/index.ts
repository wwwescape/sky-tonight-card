import { en } from "./en";
import { hi } from "./hi";
import { fr } from "./fr";
import { it } from "./it";
import { de } from "./de";
import { cs } from "./cs";

export type TranslationKey =
  | `card.${keyof typeof en.card}`
  | `objects.${keyof typeof en.objects}`
  | `moonPhases.${keyof typeof en.moonPhases}`
  | `types.${keyof typeof en.types}`
  | `time.${keyof typeof en.time}`
  | `editor.${keyof typeof en.editor}`
  | `languages.${keyof typeof en.languages}`
  | `eclipseKinds.${keyof typeof en.eclipseKinds}`
  | `eclipseTypes.${keyof typeof en.eclipseTypes}`
  | `events.${keyof typeof en.events}`
  | `showers.${keyof typeof en.showers}`;

export const translations = {
  en,
  hi,
  fr,
  it,
  de,
  cs,
} as const;

export type LanguageCode = keyof typeof translations;
