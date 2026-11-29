import { useTranslations } from "next-intl";
import { Container } from "./ui";
import { Logo } from "./Logo";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="bg-navy-950 text-white/70">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div><Logo light /><p className="mt-3 text-sm">{t("footer.tag")}</p></div>
        <nav aria-label={t("footer.nav")} className="flex flex-wrap gap-6 text-sm">
          {[["#categories", "nav.categories"], ["#network", "nav.network"], ["#why", "nav.why"], ["#contact", "nav.contact"]].map(([h, k]) => (
            <a key={h} href={h} className="transition-colors hover:text-white">{t(k)}</a>
          ))}
        </nav>
      </Container>
      <p className="border-t border-white/10 py-4 text-center text-xs">{t("footer.legal")}</p>
    </footer>
  );
}
