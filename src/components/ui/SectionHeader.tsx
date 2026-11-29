import clsx from "clsx";
import { Eyebrow } from "./Eyebrow";
import { Heading } from "./Heading";

export function SectionHeader({ eyebrow, title, muted, description, action, onDark = false, className }: {
  eyebrow?: string; title: string; muted?: string; description?: string; action?: React.ReactNode; onDark?: boolean; className?: string;
}) {
  return (
    <div className={clsx("grid items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-12", className)}>
      <div>
        {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
        <Heading title={title} muted={muted} onDark={onDark} />
      </div>
      {(description || action) && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          {description && <p className={clsx("max-w-md text-sm leading-relaxed", onDark ? "text-white/70" : "text-muted")}>{description}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
