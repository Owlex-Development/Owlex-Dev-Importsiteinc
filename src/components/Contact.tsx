import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin } from "lucide-react";
import { Section, SectionHeader, Field, Button } from "./ui";

export function Contact() {
  const t = useTranslations("contact");
  return (
    <Section id="contact" tone="white">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} />
      <div className="mt-14 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <form action="#" className="rounded-card border border-line bg-paper p-6 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("name")} name="name" required />
            <Field label={t("email")} name="email" type="email" required />
            <Field label={t("company")} name="company" />
            <Field label={t("phone")} name="phone" type="tel" />
            <Field label={t("msg")} name="message" textarea className="sm:col-span-2" />
          </div>
          <Button size="lg" arrow className="mt-5">{t("send")}</Button>
        </form>
        <aside className="rounded-card bg-navy-900 p-8 text-white">
          <h3 className="text-lg font-bold">{t("info")}</h3>
          <ul className="mt-6 space-y-5 text-sm text-white/80">
            <li className="flex items-center gap-3"><Phone className="size-5 text-accent" aria-hidden="true" /><bdi dir="ltr">+213 000 00 00 00</bdi></li>
            <li className="flex items-center gap-3"><Mail className="size-5 text-accent" aria-hidden="true" />contact@alarafexport.dz</li>
            <li className="flex items-center gap-3"><MapPin className="size-5 text-accent" aria-hidden="true" />{t("address")}</li>
          </ul>
        </aside>
      </div>
    </Section>
  );
}
