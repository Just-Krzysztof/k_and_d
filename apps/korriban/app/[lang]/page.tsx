import { notFound } from "next/navigation";


import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "cn";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = await getDictionary(lang);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-12">
      <Card>
        <CardHeader>
          <p className="text-sm font-semibold tracking-wide text-muted-foreground">Korriban</p>
          <CardTitle>{dictionary.home.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{dictionary.home.description}</CardDescription>
        </CardContent>
        <CardFooter className="gap-1 justify-center flex-col md:flex-row">
          <Link href="#" className={cn(buttonVariants({size: 'lg', variant: 'secondary'}), 'w-full',  'md:w-1/2') }>{dictionary.home.import}</Link>
          <Link href={`/${lang}/generate`} className={cn(buttonVariants({size: 'lg'}), 'w-full', 'md:w-1/2  ') }>{dictionary.home.generate}</Link>
        </CardFooter>
      </Card>
    </main>
  );
}
