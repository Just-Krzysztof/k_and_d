"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import type { EstimateDraft } from "@/lib/estimate-draft";
import { EstimatePdfDocument } from "./estimate-pdf-document";

function fileName(title: string, locale: Locale): string {
  const slug = title.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80).replace(/-$/g, "");
  return `${slug || (locale === "pl" ? "wycena" : "estimate")}.pdf`;
}

export function EstimatePdfDownload({ draft, locale, labels }: {
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
}) {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const contact = phone && email ? { phone, email } : undefined;

  return (
    <PDFDownloadLink
      document={<EstimatePdfDocument draft={draft} locale={locale} labels={labels} contact={contact} />}
      fileName={fileName(draft.title, locale)}
      className={buttonVariants({ variant: "default" })}
      onClick={(event) => { if (!event.currentTarget.getAttribute("href")) event.preventDefault(); }}
    >
      {({ loading, error }) => error ? labels.pdfError : loading ? labels.pdfPreparing : labels.pdfDownload}
    </PDFDownloadLink>
  );
}
