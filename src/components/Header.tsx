import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Container, Button } from "./ui";
import { Logo } from "./Logo";

const labels: Record<string, string> = { ar: "العربية", fr: "FR", en: "EN" };

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const links = [["#services", t("services")], ["#network", t("network")], ["#categories", t("categories")], ["#why", t("why")], ["#contact", t("contact")]];
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Alaraf Export"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="text-ink/75 transition-colors hover:text-accent">{label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 text-xs font-semibold" role="group" aria-label="Language">
            {routing.locales.map((l) => (
              <Link key={l} href="/" locale={l} aria-current={l === locale ? "true" : undefined}
                className={`rounded px-2 py-1 transition-colors ${l === locale ? "bg-ink text-white" : "text-ink/70 hover:bg-ink/10"}`}>{labels[l]}</Link>
            ))}
          </div>
          <Button href="#contact" variant="outline" arrow className="hidden sm:inline-flex">{t("quote")}</Button>
        </div>
      </Container>
    </header>
  );
}
