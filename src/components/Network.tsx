import { useTranslations } from "next-intl";
import { Section, SectionHeader, Stat } from "./ui";

const dots: [number, number][] = [[250, 150], [190, 110], [330, 90], [430, 140], [520, 100], [460, 210], [120, 200], [350, 230]];
const origin: [number, number] = [275, 135];

export function Network() {
  const t = useTranslations("network");
  const stats = t.raw("stats") as { v: string; l: string }[];
  return (
    <Section id="network" tone="navy">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader className="md:grid-cols-1" eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} description={t("sub")} onDark />
          <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/15 rtl:divide-x-reverse">
            {stats.map((s) => <Stat key={s.l} value={s.v} label={s.l} onDark className="px-4 first:ps-0" />)}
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
    </Section>
  );
}
