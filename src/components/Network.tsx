import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import { Section, SectionHeader } from "./ui";

const dots: [number, number][] = [[380, 70], [440, 130], [400, 215], [210, 215], [130, 150]]; // TN, LY, NE, ML, MR
const origin: [number, number] = [290, 120];

export function Network() {
  const t = useTranslations("network");
  const countries = t.raw("countries") as string[];
  return (
    <Section id="network" tone="navy">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader className="md:grid-cols-1" eyebrow={t("eyebrow")} title={t("title")} muted={t("muted")} description={t("sub")} onDark />
          <ul className="mt-10 flex max-w-md flex-wrap gap-3">
            {countries.map((c) => (
              <li key={c} className="inline-flex items-center gap-2 rounded-control border border-white/20 px-4 py-2 text-sm font-semibold">
                <MapPin className="size-4 text-accent" aria-hidden="true" />{c}
              </li>
            ))}
          </ul>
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
