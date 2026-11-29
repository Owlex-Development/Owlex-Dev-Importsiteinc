import clsx from "clsx";

const control = "w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/35";
const box = "block rounded-control border border-line bg-white/70 px-4 py-2.5 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20";

export function Field({ label, className, textarea, ...p }: { label: string; className?: string; textarea?: boolean } &
  React.ComponentProps<"input"> & React.ComponentProps<"textarea">) {
  return (
    <label className={clsx(box, className)}>
      <span className="mb-0.5 block text-xs font-semibold text-ink">{label}</span>
      {textarea ? <textarea rows={4} className={clsx(control, "resize-none")} {...(p as React.ComponentProps<"textarea">)} />
        : <input className={control} {...(p as React.ComponentProps<"input">)} />}
    </label>
  );
}
