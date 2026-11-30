"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqSectionProps {
  faqs: FaqItem[];
  dark?: boolean;
}

export default function FaqSection({ faqs, dark }: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      className={`py-16 lg:py-24 ${
        dark
          ? "bg-surface-dark text-ink-on-dark"
          : "bg-surface-card border-t border-line-hairline"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          eyebrow="Common questions"
          title="Frequently asked questions"
          subtitle="Clear, honest answers about how we assess, treat, and help you plan your first visit."
          dark={dark}
        />

        <div className="max-w-3xl mx-auto mt-12 space-y-3">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div
                key={q}
                className={`rounded-xl border transition-colors duration-150 ${
                  dark
                    ? isOpen
                      ? "bg-surface-dark-card border-white/20"
                      : "bg-surface-dark-card/60 border-line-dark hover:border-white/20"
                    : isOpen
                      ? "bg-surface-card border-accent-blue/30"
                      : "bg-surface-page border-line-hairline hover:border-ink-muted/30"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40"
                >
                  <span
                    className={`text-[15px] font-medium leading-snug ${
                      dark ? "text-ink-on-dark" : "text-ink-primary"
                    }`}
                  >
                    {q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-lg shrink-0 grid place-items-center transition-colors duration-150 ${
                      dark
                        ? isOpen
                          ? "bg-accent-blue text-white"
                          : "bg-white/10 text-ink-on-dark-muted"
                        : isOpen
                          ? "bg-accent-blue text-white"
                          : "bg-surface-raised text-ink-secondary"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p
                      className={`text-[14px] leading-relaxed max-w-2xl ${
                        dark ? "text-ink-on-dark-muted" : "text-ink-secondary"
                      }`}
                    >
                      {a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
