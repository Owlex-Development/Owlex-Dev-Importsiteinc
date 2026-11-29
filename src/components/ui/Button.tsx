import clsx from "clsx";
import { ArrowRight } from "lucide-react";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  outline: "border border-ink/25 text-ink hover:bg-ink/5",
  "outline-light": "border border-white/40 text-white hover:bg-white/10",
  link: "text-accent underline-offset-8 hover:underline px-0 py-0",
} as const;
const sizes = { md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" } as const;

type Props = { variant?: keyof typeof variants; size?: keyof typeof sizes; arrow?: boolean; className?: string; children: React.ReactNode } &
  ({ href: string } & Omit<React.ComponentProps<"a">, "href" | "children" | "className"> | { href?: undefined } & Omit<React.ComponentProps<"button">, "children" | "className">);

export function Button({ variant = "primary", size = "md", arrow, className, children, ...rest }: Props) {
  const cls = clsx(
    "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    variants[variant], variant !== "link" && sizes[size], className,
  );
  const content = <>{children}{arrow && <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />}</>;
  if ("href" in rest && rest.href) return <a className={cls} {...(rest as React.ComponentProps<"a">)}>{content}</a>;
  return <button className={cls} {...(rest as React.ComponentProps<"button">)}>{content}</button>;
}
