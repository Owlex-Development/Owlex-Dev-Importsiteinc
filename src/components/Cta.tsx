import { useTranslations } from "next-intl";

export function Cta() {
  const t = useTranslations("cta");
  return (
    <section className="bg-navy-950 py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">{t("title")}</h2>
          <p className="mt-2 text-white/70">{t("sub")}</p>
        </div>
        <div className="flex gap-3">
          <a href="#contact" className="rounded-md bg-brand-red px-6 py-3 font-semibold transition-colors hover:bg-brand-red-dark">{t("a")}</a>
          <a href="#contact" className="rounded-md border border-white/40 px-6 py-3 font-semibold transition-colors hover:bg-white/10">{t("b")}</a>
        </div>
      </div>
    </section>
  );
}
