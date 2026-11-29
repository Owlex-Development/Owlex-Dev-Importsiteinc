import Image from "next/image";
import { useTranslations } from "next-intl";
import { Palmtree, Droplets, Wheat, Hammer, Building2, FlaskConical, ArrowRight } from "lucide-react";

const photos: (string | undefined)[] = ["dates", "olive-oil"];
const icons = [Palmtree, Droplets, Wheat, Hammer, Building2, FlaskConical];

export function Categories() {
  const t = useTranslations("categories");
  const items = t.raw("items") as { n: string; d: string }[];
  return (
    <section id="categories" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{t("eyebrow")}</p>
        <h2 className="mt-3 max-w-xl text-3xl font-extrabold sm:text-4xl">{t("title")}</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => {
            const Icon = icons[i];
            return (
              <a key={c.n} href="#contact" className="group overflow-hidden rounded-xl border border-navy-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-xl">
                {photos[i] && (
                  <Image src={`/images/${photos[i]}.webp`} alt={c.n} width={1000} height={750} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                )}
                <div className="p-6">
                <span className="grid size-12 place-items-center rounded-lg bg-navy-900 text-white transition-colors group-hover:bg-brand-red">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{c.n}</h3>
                <p className="mt-2 text-sm text-navy-900/65">{c.d}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                  {t("more")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
