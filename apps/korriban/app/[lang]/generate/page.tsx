import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { EstimateForm } from "./estimate-form";

export default async function GeneratePage({ params }: PageProps<"/[lang]/generate">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { generator } = await getDictionary(lang);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <EstimateForm locale={lang} labels={generator} />
    </main>
  );
}
