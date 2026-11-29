import { useTranslations } from "next-intl";

const dots: [number, number][] = [[250, 150], [190, 110], [330, 90], [430, 140], [520, 100], [460, 210], [120, 200], [350, 230]];

export function Network() {
  const t = useTranslations("network");
  const stats = t.raw("stats") as { v: string; l: string }[];
  const origin: [number, number] = [275, 135];
  return (
    <section id="network" className="scroll-mt-16 bg-navy-900 py-20 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t("title")}</h2>
          <p className="mt-4 max-w-md text-white/70">{t("sub")}</p>
          <dl className="mt-8 inline-grid grid-cols-3 divide-x divide-white/15 rounded-lg border border-white/15 rtl:divide-x-reverse">
            {stats.map((s) => (
              <div key={s.l} className="px-6 py-4">
                <dd className="text-2xl font-bold text-white">{s.v}</dd>
                <dt className="text-xs text-white/60">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
        <svg viewBox="0 0 640 320" role="img" aria-label="Trade routes from Algeria" className="w-full">
          {dots.map(([x, y], i) => (
            <path key={i} d={`M${origin[0]} ${origin[1]} Q ${(origin[0] + x) / 2} ${Math.min(origin[1], y) - 60} ${x} ${y}`} fill="none" stroke="#d62839" strokeOpacity=".6" strokeWidth="1.2" strokeDasharray="4 4" />
          ))}
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#fff" fillOpacity=".85" />)}
          <circle cx={origin[0]} cy={origin[1]} r="14" fill="#d62839" fillOpacity=".25" />
          <circle cx={origin[0]} cy={origin[1]} r="6" fill="#d62839" />
        </svg>
      </div>
    </section>
  );
}
