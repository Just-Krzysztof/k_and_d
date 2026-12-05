import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { EstimateForm } from "./estimate-form";
import { ScrollToTopButton } from "./scroll-to-top-button";

export default async function GeneratePage({ params }: PageProps<"/[lang]/generate">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { generator } = await getDictionary(lang);

  return (
    <main id="estimate-page" tabIndex={-1} className="mx-auto min-h-screen w-full max-w-5xl px-4 pt-8 pb-20 focus:outline-none sm:px-8 sm:pt-12 sm:pb-24">
      <EstimateForm locale={lang} labels={generator} />
      <ScrollToTopButton label={generator.scrollToTop} />
    </main>
  );
}
