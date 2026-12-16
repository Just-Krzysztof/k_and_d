/* eslint-disable jsx-a11y/alt-text -- react-pdf Image does not support an alt prop. */
import { Document, Font, Image, Page, Text, View } from "@react-pdf/renderer";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { calculateEstimateTotals, type EstimateDraft } from "@/lib/estimate-draft";
import { EstimatePdfCategory } from "./estimate-pdf-category";
import { EstimatePdfContact } from "./estimate-pdf-contact";
import { pdfStyles } from "./estimate-pdf-styles";
import { EstimatePdfTotals } from "./estimate-pdf-totals";

Font.register({
  family: "Lato",
  fonts: [
    { src: "/fonts/Lato-Regular.woff", fontWeight: 400 },
    { src: "/fonts/Lato-Bold.woff", fontWeight: 700 },
  ],
});

export function EstimatePdfDocument({ draft, locale, labels, logoSrc = "/logo.png", contact }: {
  draft: EstimateDraft;
  locale: Locale;
  labels: Dictionary["generator"];
  logoSrc?: string;
  contact?: { phone: string; email: string };
}) {
  const totals = calculateEstimateTotals(draft);

  return (
    <Document title={draft.title.trim()} language={locale}>
      <Page size="A4" style={pdfStyles.page} wrap>
        <View style={pdfStyles.header} wrap={false}>
          <View style={pdfStyles.headerContent}>
            <Text style={pdfStyles.eyebrow}>{labels.previewTitle}</Text>
            <Text style={pdfStyles.title}>{draft.title.trim()}</Text>
            <Text style={pdfStyles.description}>{draft.description.trim() || labels.noDescription}</Text>
          </View>
          <Image src={logoSrc} style={pdfStyles.logo} />
        </View>
        {totals && (
          <View style={pdfStyles.topSummary} wrap={false}>
            <EstimatePdfTotals totals={totals} draft={draft} locale={locale} labels={labels} label={labels.summary} />
          </View>
        )}
        {draft.categories.map((category) => (
          <EstimatePdfCategory key={category.id} category={category} draft={draft} locale={locale} labels={labels} />
        ))}
        {totals && (
          <View style={pdfStyles.summary} wrap={false}>
            <EstimatePdfTotals totals={totals} draft={draft} locale={locale} labels={labels} label={labels.summary} />
          </View>
        )}
        {contact && <EstimatePdfContact phone={contact.phone} email={contact.email} />}
      </Page>
    </Document>
  );
}
