import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Team from "@/components/Team";
import Investors from "@/components/Investors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Header t={t} locale={locale} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Team t={t} locale={locale} />
        <Investors t={t} />
        <Contact t={t} locale={locale} />
      </main>
      <Footer t={t} />
    </>
  );
}
