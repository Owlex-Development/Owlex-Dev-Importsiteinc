import { useTranslations } from "next-intl";
import { Palmtree, Droplets, Wheat, Hammer, Building2, FlaskConical } from "lucide-react";
import { Section, SectionHeader, PhotoCard } from "./ui";

const meta = [
  { icon: Palmtree, image: "/images/dates.webp" },
  { icon: Droplets, image: "/images/olive-oil.webp" },
  { icon: Wheat }, { icon: Hammer }, { icon: Building2 }, { icon: FlaskConical },
] as const;

export function Categories() {
  const t = useTranslations("categories");
  const items = t.raw("items") as { n: string; d: string }[];
  return (
    <Section id="categories" tone="white">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} description={t("desc")} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <PhotoCard key={c.n} title={c.n} description={c.d} icon={meta[i].icon} image={"image" in meta[i] ? meta[i].image : undefined} cta={t("more")} />
        ))}
      </div>
    </Section>
  );
}
