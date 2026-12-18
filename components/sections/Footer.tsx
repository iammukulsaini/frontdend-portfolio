import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink-light bg-surface-mutedLight dark:border-ink-dark dark:bg-surface-dark">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-chunky border-2 border-ink-light bg-accent-lime font-display text-sm font-extrabold text-ink-light dark:border-ink-dark">
              {SITE_CONTENT.profile.initials}
            </span>
            <span className="font-display text-lg font-extrabold text-ink-light dark:text-ink-dark">
              {SITE_CONTENT.profile.name}
            </span>
          </div>
          <p className="mt-2 font-mono text-xs text-ink-mutedLight dark:text-ink-mutedDark">
            {SITE_CONTENT.profile.title} · {SITE_CONTENT.profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold">
          <a
            href={`mailto:${SITE_CONTENT.profile.email}`}
            className="rounded-chunky border-2 border-ink-light bg-surface-light px-3 py-1.5 text-ink-light hover:bg-accent-lime dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-limeBright dark:hover:text-ink-light"
          >
            {SITE_CONTENT.profile.email}
          </a>
          <a
            href={`tel:${SITE_CONTENT.profile.phone}`}
            className="rounded-chunky border-2 border-ink-light bg-surface-light px-3 py-1.5 text-ink-light hover:bg-accent-yellow dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
          >
            {SITE_CONTENT.profile.phone}
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-chunky border-2 border-ink-light bg-accent-coral px-3 py-1.5 text-ink-light shadow-brutal-sm hover:bg-accent-coralBright dark:border-ink-dark"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
