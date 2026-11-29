import { useTranslations } from "next-intl";
import { Container, Stat } from "./ui";

export function Stats() {
  const items = useTranslations().raw("stats") as { v: string; l: string }[];
  return (
    <section className="border-b border-line bg-paper">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4 md:divide-x md:divide-line md:rtl:divide-x-reverse">
          {items.map((s) => <Stat key={s.l} value={s.v} label={s.l} className="md:px-8 md:first:ps-0" />)}
        </dl>
      </Container>
    </section>
  );
}
