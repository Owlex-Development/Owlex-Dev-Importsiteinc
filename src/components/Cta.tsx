import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container, Heading, Button } from "./ui";

export function Cta() {
  const t = useTranslations("cta");
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-24 text-white">
      <Image src="/images/hero.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30 rtl:-scale-x-100" />
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Heading title={t("title")} muted={t("muted")} onDark />
          <p className="mt-5 max-w-md text-white/70">{t("sub")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="#contact" size="lg" arrow>{t("a")}</Button>
          <Button href="#contact" size="lg" variant="outline-light">{t("b")}</Button>
        </div>
      </Container>
    </section>
  );
}
