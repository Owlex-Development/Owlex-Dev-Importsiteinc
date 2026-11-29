import { useTranslations } from "next-intl";
import { Truck, Ship, Plane, FileCheck } from "lucide-react";
import { Section, SectionHeader, PhotoCard } from "./ui";

const meta = [{ icon: Truck }, { icon: Ship }, { icon: Plane }, { icon: FileCheck }];
// TODO: add `image` (e.g. "/images/road-freight.webp") to each entry when photos are ready

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as { n: string; d: string }[];
  return (
    <Section id="services" tone="white">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} description={t("desc")} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((s, i) => <PhotoCard key={s.n} title={s.n} description={s.d} icon={meta[i].icon} cta={t("more")} />)}
      </div>
    </Section>
  );
}
