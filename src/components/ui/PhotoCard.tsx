import Image from "next/image";
import clsx from "clsx";
import { ArrowRight, type LucideIcon } from "lucide-react";

/** Full-bleed photo card with bottom text (reference style). Falls back to a navy gradient + icon when no photo. */
export function PhotoCard({ title, description, image, icon: Icon, href = "#contact", cta, className }: {
  title: string; description: string; image?: string; icon: LucideIcon; href?: string; cta: string; className?: string;
}) {
  return (
    <a href={href} className={clsx("group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card text-white shadow-card", className)}>
      {image ? (
        <Image src={image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div className="-z-20 absolute inset-0 grid place-items-center bg-gradient-to-br from-navy-700 to-navy-950">
          <Icon className="size-24 text-white/10" aria-hidden="true" />
        </div>
      )}
      <div className="-z-10 absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" aria-hidden="true" />
      <div className="p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-1.5 text-sm text-white/75">{description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
          {cta} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
