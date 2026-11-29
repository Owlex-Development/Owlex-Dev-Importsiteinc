import { useTranslations } from "next-intl";
import Image from "next/image";
import { Search, ArrowRight } from "lucide-react";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" className="object-cover rtl:-scale-x-100" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/65 to-navy-950/10 rtl:bg-gradient-to-l" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-36">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
          <span className="h-px w-8 bg-brand-red" />{t("eyebrow")}
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-6xl">
          {t("title1")} <span className="text-brand-red">{t("title2")}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/75">{t("sub")}</p>
        <form role="search" className="mt-10 flex max-w-2xl overflow-hidden rounded-lg bg-white shadow-2xl" action="#">
          <label htmlFor="q" className="sr-only">{t("search")}</label>
          <div className="flex flex-1 items-center gap-3 px-4">
            <Search className="size-5 text-navy-900/50" aria-hidden="true" />
            <input id="q" name="q" placeholder={t("search")} className="h-14 w-full bg-transparent text-navy-900 outline-none placeholder:text-navy-900/40" />
          </div>
          <button className="bg-brand-red px-6 font-semibold transition-colors hover:bg-brand-red-dark sm:px-8">{t("searchBtn")}</button>
        </form>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 font-semibold transition-colors hover:bg-brand-red-dark">
            {t("cta1")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </a>
          <a href="#categories" className="rounded-md border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10">{t("cta2")}</a>
        </div>
      </div>
    </section>
  );
}
