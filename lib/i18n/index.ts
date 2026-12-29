import type { es } from "./es"
import type { en } from "./en"
import type { fr } from "./fr"
import type { de } from "./de"
import type { pt } from "./pt"
import type { it } from "./it"
import type { zh } from "./zh"

export type Language = "es" | "en" | "fr" | "de" | "pt" | "it" | "zh"

export type Translations =
  | typeof es
  | typeof en
  | typeof fr
  | typeof de
  | typeof pt
  | typeof it
  | typeof zh

export const LANGUAGES: Language[] = ["es", "en", "fr", "de", "pt", "it", "zh"]

const loaders: Record<Language, () => Promise<Translations>> = {
  es: () => import("./es").then((m) => m.es),
  en: () => import("./en").then((m) => m.en),
  fr: () => import("./fr").then((m) => m.fr),
  de: () => import("./de").then((m) => m.de),
  pt: () => import("./pt").then((m) => m.pt),
  it: () => import("./it").then((m) => m.it),
  zh: () => import("./zh").then((m) => m.zh),
}

export function loadTranslations(language: Language): Promise<Translations> {
  return loaders[language]()
}
