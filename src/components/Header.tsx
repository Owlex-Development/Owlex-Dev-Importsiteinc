import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Logo } from "./Logo";

const labels: Record<string, string> = { ar: "العربية", fr: "FR", en: "EN" };

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const links = [
    ["#categories", t("categories")],
    ["#network", t("network")],
    ["#why", t("why")],
    ["#contact", t("contact")],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Alaraf Export"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-navy-900/80 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-brand-red">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 text-xs font-semibold" role="group" aria-label="Language">
            {routing.locales.map((l) => (
              <Link key={l} href="/" locale={l}
                aria-current={l === locale ? "true" : undefined}
                className={`rounded px-2 py-1 transition-colors ${l === locale ? "bg-navy-900 text-white" : "text-navy-900/70 hover:bg-navy-900/10"}`}>
                {labels[l]}
              </Link>
            ))}
          </div>
          <a href="#contact" className="hidden rounded-md bg-brand-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark sm:inline-block">
            {t("quote")}
          </a>
        </div>
      </div>
    </header>
  );
}
