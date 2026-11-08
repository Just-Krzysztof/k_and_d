import "server-only";

import type { Locale } from "./config";

const dictionaries = {
  pl: () => import("./dictionaries/pl").then((module) => module.default),
  en: () => import("./dictionaries/en").then((module) => module.default),
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}
