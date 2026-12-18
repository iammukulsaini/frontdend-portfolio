import type { AccentColor } from "@/data/content";
import { ACCENT_TOKENS } from "@/lib/accents";

interface SectionHeaderProps {
  number: string;
  annotation: string;
  title: string;
  subtitle?: string;
  accent?: AccentColor;
  align?: "split" | "left";
}

export function SectionHeader({
  number,
  annotation,
  title,
  subtitle,
  accent = "lime",
  align = "split",
}: SectionHeaderProps) {
  const token = ACCENT_TOKENS[accent];

  if (align === "left") {
    return (
      <div className="mb-10 max-w-3xl">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-chunky px-2.5 py-1 font-mono text-xs font-bold shadow-brutal-sm ${token.badge}`}
          >
            {number}
          </span>
          <span className="wb-annotation">{annotation}</span>
        </div>
        <h2 className="font-display text-section-fluid font-extrabold text-ink-light dark:text-ink-dark">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-base text-ink-mutedLight dark:text-ink-mutedDark md:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mb-10 flex flex-col gap-4 border-b-2 border-ink-light/15 pb-6 dark:border-ink-dark/15 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-chunky px-2.5 py-1 font-mono text-xs font-bold shadow-brutal-sm ${token.badge}`}
          >
            {number}
          </span>
          <span className="wb-annotation">{annotation}</span>
        </div>
        <h2 className="font-display text-section-fluid font-extrabold text-ink-light dark:text-ink-dark">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="max-w-md text-sm font-medium text-ink-mutedLight dark:text-ink-mutedDark md:text-right md:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
