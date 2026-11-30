import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonHref: string;
}

export default function CTABanner({
  title,
  subtitle,
  buttonText,
  buttonHref,
}: CTABannerProps) {
  return (
    <div className="mt-12 bg-surface-dark border border-line-dark rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="space-y-1.5">
        <div className="clinical-rule mb-2" aria-hidden="true">
          <span className="clinical-rule-blue" />
          <span className="clinical-rule-green" />
        </div>
        <h3 className="text-ink-on-dark text-[18px] sm:text-[20px] font-medium">
          {title}
        </h3>
        <p className="text-ink-on-dark-muted text-[14px] leading-relaxed">
          {subtitle}
        </p>
      </div>
      <Link
        href={buttonHref}
        className="inline-flex items-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-5 h-10 text-[13px] font-medium transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        {buttonText}
        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
      </Link>
    </div>
  );
}
