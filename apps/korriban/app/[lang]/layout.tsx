import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from 'next/image'
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "@/components/language-switcher";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { metadata } = await getDictionary(lang);
  return {
    ...metadata,
    alternates: { languages: { pl: "/pl", en: "/en" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

    const dictionary = await getDictionary(lang);

  return (
    <html lang={lang} className="h-full font-sans antialiased">
      <body className="min-h-full bg-background">
        <header className="w-full flex justify-center">
          <Image
            loading="eager"
            alt="Korriban logo"       
            width={200}
            height={200}
            src="/logo.png" />
        </header>
        <div className="flex justify-center">
          <LanguageSwitcher locale={lang} labels={dictionary.language} />
        </div>
        {children}
      </body>
    </html>
  );
}
