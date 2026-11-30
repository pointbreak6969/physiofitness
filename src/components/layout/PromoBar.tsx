import { Phone } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="hidden sm:block bg-surface-dark text-ink-on-dark-muted text-[13px] py-2 px-6 border-b border-line-dark">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-accent-vitality shrink-0"
            aria-hidden="true"
          />
          <span>Birauta-17, Pokhara · Mon–Fri 07:00–21:00 · Sat 09:00–21:00</span>
        </div>
        <a
          href="tel:+977061451237"
          className="inline-flex items-center gap-2 font-mono tabular-nums text-ink-on-dark hover:text-white transition-colors duration-150"
        >
          <Phone className="w-3.5 h-3.5 text-ink-on-dark-muted" strokeWidth={1.5} />
          +977 061-451237
        </a>
      </div>
    </div>
  );
}
