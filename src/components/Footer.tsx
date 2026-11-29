import { useTranslations } from "next-intl";
import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div><Logo light /><p className="mt-3 text-sm">{t("footer.tag")}</p></div>
        <nav aria-label={t("footer.nav")} className="flex flex-wrap gap-6 text-sm">
          <a href="#categories" className="hover:text-white">{t("nav.categories")}</a>
          <a href="#network" className="hover:text-white">{t("nav.network")}</a>
          <a href="#why" className="hover:text-white">{t("nav.why")}</a>
          <a href="#contact" className="hover:text-white">{t("nav.contact")}</a>
        </nav>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">{t("footer.legal")}</p>
    </footer>
  );
}
