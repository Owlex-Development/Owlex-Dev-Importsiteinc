import clsx from "clsx";

export function Eyebrow({ children, onDark = false, className }: { children: React.ReactNode; onDark?: boolean; className?: string }) {
  return <p className={clsx("type-eyebrow mb-4", onDark ? "text-white/60" : "text-muted", className)}>{children}</p>;
}
