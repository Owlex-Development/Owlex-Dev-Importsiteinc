import { useTranslations } from "next-intl";
import { ShieldCheck, FileText, MessagesSquare, Truck } from "lucide-react";

const icons = [ShieldCheck, FileText, MessagesSquare, Truck];

export function Why() {
  const t = useTranslations("why");
  const items = t.raw("items") as { t: string; d: string }[];
  return (
    <section id="why" className="scroll-mt-16 bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{t("title")}</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = icons[i];
            return (
              <div key={it.t}>
                <Icon className="size-8 text-brand-red" aria-hidden="true" />
                <h3 className="mt-4 font-bold">{it.t}</h3>
                <p className="mt-2 text-sm text-navy-900/65">{it.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
