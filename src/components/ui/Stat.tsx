import clsx from "clsx";

export function Stat({ value, label, onDark = false, className }: { value: string; label: string; onDark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <dd className={clsx("text-4xl font-black leading-none sm:text-5xl", onDark ? "text-white" : "text-ink")}>{value}</dd>
      <dt className={clsx("mt-2 text-sm font-semibold", onDark ? "text-white/60" : "text-muted")}>{label}</dt>
    </div>
  );
}
