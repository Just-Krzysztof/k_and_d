"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

type Props = {
  locale: Locale;
  labels: Dictionary["language"];
};

export function LanguageSwitcher({ locale, labels }: Props) {
  const pathname = usePathname();
  const currentPrefix = `/${locale}`;
  const pathAfterLocale = pathname.startsWith(`${currentPrefix}/`)
    ? pathname.slice(currentPrefix.length)
    : "";

  return (
    <nav aria-label={labels.label} className="flex items-center gap-2 text-sm">
      <Link
        href={`/pl${pathAfterLocale}`}
        hrefLang="pl"
        lang="pl"
        aria-current={locale === "pl" ? "page" : undefined}
        className={locale === "pl" ? "font-semibold underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}
      >
        {labels.polish}
      </Link>
      <span aria-hidden="true" className="text-muted-foreground">/</span>
      <Link
        href={`/en${pathAfterLocale}`}
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
        className={locale === "en" ? "font-semibold underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}
      >
        {labels.english}
      </Link>
    </nav>
  );
}
