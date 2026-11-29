import { useTranslations } from "next-intl";
import { ShieldCheck, FileText, MessagesSquare, Truck } from "lucide-react";
import { Section, SectionHeader } from "./ui";

const icons = [ShieldCheck, FileText, MessagesSquare, Truck];

export function Why() {
  const t = useTranslations("why");
  const items = t.raw("items") as { t: string; d: string }[];
  return (
    <Section id="why" tone="paper">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} />
      <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => {
          const Icon = icons[i];
          return (
            <div key={it.t} className="border-t-2 border-ink pt-6">
              <Icon className="size-7 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.d}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
