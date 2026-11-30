import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  crumb: string;
  subtitle?: string;
}

export default function PageBanner({ title, crumb, subtitle }: PageBannerProps) {
  return (
    <section className="bg-surface-card border-b border-line-hairline py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-6">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-[13px] text-ink-muted mb-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors duration-150"
          >
            <Home className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
          <span className="text-ink-primary font-medium">{crumb}</span>
        </nav>

        <div className="flex flex-col gap-3">
          <div className="clinical-rule" aria-hidden="true">
            <span className="clinical-rule-blue" />
            <span className="clinical-rule-green" />
          </div>
          <h1 className="text-[32px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] font-medium text-ink-primary">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[15px] sm:text-[16px] text-ink-secondary max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
