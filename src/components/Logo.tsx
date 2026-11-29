export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-extrabold tracking-tight">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#d62839" />
        <path d="M8 23 16 8l8 15h-4l-4-8-4 8H8Z" fill="#fff" />
      </svg>
      <span className={light ? "text-white" : "text-navy-900"}>
        ALARAF <span className="text-brand-red">EXPORT</span>
      </span>
    </span>
  );
}
