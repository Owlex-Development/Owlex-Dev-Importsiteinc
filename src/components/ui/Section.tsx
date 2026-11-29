import clsx from "clsx";
import { Container } from "./Container";

const tones = {
  white: "bg-white text-ink",
  paper: "bg-paper text-ink",
  navy: "bg-navy-900 text-white",
  dark: "bg-navy-950 text-white",
} as const;

export function Section({ tone = "white", id, className, children }: {
  tone?: keyof typeof tones; id?: string; className?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className={clsx("scroll-mt-16 py-20 lg:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}
