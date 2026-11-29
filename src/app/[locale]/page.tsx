import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { Categories } from "@/components/Categories";
import { Network } from "@/components/Network";
import { Why } from "@/components/Why";
import { Cta } from "@/components/Cta";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Header />
      <main>
        <Hero /><Stats /><Services /><Network /><Categories /><Why /><Cta /><Contact />
      </main>
      <Footer />
    </>
  );
}
