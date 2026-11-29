import { useTranslations } from "next-intl";

export function Stats() {
  const t = useTranslations();
  const items = t.raw("stats") as { v: string; l: string }[];
  return (
    <section className="bg-surface">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-4 md:divide-x md:divide-navy-900/10 md:rtl:divide-x-reverse">
        {items.map((s) => (
          <div key={s.l} className="px-6">
            <dd className="text-4xl font-extrabold text-navy-900">{s.v}</dd>
            <dt className="mt-1 text-sm text-navy-900/60">{s.l}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
