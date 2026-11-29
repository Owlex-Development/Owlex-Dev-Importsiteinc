import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin } from "lucide-react";

const field = "w-full rounded-md border border-navy-900/20 bg-white px-3 py-3 text-sm outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20";

export function Contact() {
  const t = useTranslations("contact");
  return (
    <section id="contact" className="scroll-mt-16 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <form className="rounded-xl border border-navy-900/10 bg-white p-6 shadow-sm sm:p-8" action="#">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{t("eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-extrabold">{t("title")}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {([["name", "text"], ["email", "email"], ["company", "text"], ["phone", "tel"]] as const).map(([k, type]) => (
              <label key={k} className="block text-sm font-medium">
                <span className="mb-1 block">{t(k)}</span>
                <input name={k} type={type} className={field} required={k === "name" || k === "email"} />
              </label>
            ))}
            <label className="block text-sm font-medium sm:col-span-2">
              <span className="mb-1 block">{t("msg")}</span>
              <textarea name="message" rows={5} className={field} />
            </label>
          </div>
          <button className="mt-6 rounded-md bg-brand-red px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-red-dark">{t("send")}</button>
        </form>
        <aside className="rounded-xl bg-surface p-8">
          <h3 className="text-lg font-bold">{t("info")}</h3>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex items-center gap-3"><Phone className="size-5 text-brand-red" aria-hidden="true" /><bdi dir="ltr">+213 000 00 00 00</bdi></li>
            <li className="flex items-center gap-3"><Mail className="size-5 text-brand-red" aria-hidden="true" />contact@alarafexport.dz</li>
            <li className="flex items-center gap-3"><MapPin className="size-5 text-brand-red" aria-hidden="true" />{t("address")}</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
