interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  dark?: boolean;
  align?: "center" | "left";
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark,
  align = "center",
}: SectionHeaderProps) {
  const isLeft = align === "left";

  return (
    <div className={isLeft ? "text-left" : "text-center"}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isLeft ? "" : "justify-center"
          }`}
        >
          <span className="clinical-rule" aria-hidden="true">
            <span className="clinical-rule-blue" />
            <span className="clinical-rule-green" />
          </span>
          <span
            className={`text-[13px] font-medium ${
              dark ? "text-ink-on-dark-muted" : "text-ink-muted"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] font-medium ${
          dark ? "text-ink-on-dark" : "text-ink-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-[15px] leading-relaxed max-w-xl ${
            isLeft ? "" : "mx-auto"
          } ${dark ? "text-ink-on-dark-muted" : "text-ink-secondary"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
