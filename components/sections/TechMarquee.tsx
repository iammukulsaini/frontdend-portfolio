import { SITE_CONTENT } from "@/data/content";

function MarqueeTrack({
  items,
  reverse = false,
  accentClass,
}: {
  items: readonly string[];
  reverse?: boolean;
  accentClass: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="group flex overflow-hidden py-2.5">
      <div
        className={`flex shrink-0 items-center gap-4 pr-4 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-4">
            <span
              className={`rounded-pill border-2 border-ink-light px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wide shadow-brutal-sm dark:border-ink-dark sm:text-sm ${accentClass}`}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-sm font-bold text-ink-light dark:text-ink-dark"
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Core technology stack"
      className="border-y-2 border-ink-light bg-accent-yellow/35 py-2 dark:border-ink-dark dark:bg-surface-mutedDark"
    >
      <MarqueeTrack
        items={SITE_CONTENT.marqueePrimary}
        accentClass="bg-surface-light text-ink-light dark:bg-surface-dark dark:text-ink-dark"
      />
      <MarqueeTrack
        items={SITE_CONTENT.marqueeSecondary}
        reverse
        accentClass="bg-accent-lime text-ink-light dark:bg-accent-limeBright dark:text-ink-light"
      />
    </section>
  );
}
