import clsx from "clsx";

/** Two-tone heading: `title` solid + `muted` toned down (reference style). */
export function Heading({ title, muted, as: Tag = "h2", size = "title", onDark = false, className }: {
  title: string; muted?: string; as?: "h1" | "h2" | "h3"; size?: "display" | "title"; onDark?: boolean; className?: string;
}) {
  return (
    <Tag className={clsx(size === "display" ? "type-display" : "type-title", className)}>
      <span className="block">{title}</span>
      {muted && <span className={clsx("block", onDark ? "text-white/45" : "text-ink/40")}>{muted}</span>}
    </Tag>
  );
}
