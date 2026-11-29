import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container, Eyebrow, Heading, Button, Field } from "./ui";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover rtl:-scale-x-100" />
      <div className="-z-10 absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/60 to-navy-950/10 rtl:bg-gradient-to-l" aria-hidden="true" />
      <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.35fr_0.75fr] lg:py-28">
        <div>
          <Eyebrow onDark>{t("eyebrow")}</Eyebrow>
          <Heading as="h1" size="display" onDark title={t("title1")} muted={t("title2")} />
          <p className="mt-8 max-w-lg text-lg text-white/75">{t("sub")}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#contact" size="lg" arrow>{t("cta1")}</Button>
            <Button href="#categories" size="lg" variant="outline-light">{t("cta2")}</Button>
          </div>
        </div>
        <form action="#" className="rounded-card bg-white/92 p-6 text-ink shadow-float backdrop-blur sm:p-8">
          <h2 className="text-2xl font-extrabold">{t("form.title")}</h2>
          <p className="mt-2 text-sm text-muted">{t("form.sub")}</p>
          <div className="mt-6 space-y-3">
            <Field label={t("form.product")} name="product" placeholder={t("form.productPh")} required />
            <Field label={t("form.destination")} name="destination" placeholder={t("form.destinationPh")} />
            <Field label={t("form.details")} name="details" placeholder={t("form.detailsPh")} />
          </div>
          <Button size="lg" arrow className="mt-5 w-full">{t("form.submit")}</Button>
          <p className="mt-4 text-xs text-muted">{t("form.note")}</p>
        </form>
      </Container>
    </section>
  );
}
