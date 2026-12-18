"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }, 220);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink-light bg-canvas-light/95 backdrop-blur-sm dark:border-ink-dark dark:bg-canvas-dark/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          data-cursor-label="HOME"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-chunky border-2 border-ink-light bg-accent-lime font-display text-base font-extrabold text-ink-light shadow-brutal-sm transition-transform group-hover:-rotate-3 dark:border-ink-dark">
            {SITE_CONTENT.profile.initials}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
              {SITE_CONTENT.profile.name}
            </span>
            <span className="font-mono text-[11px] text-ink-mutedLight dark:text-ink-mutedDark">
              {"// workbench.dev"}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONTENT.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-chunky px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-ink-light transition-colors hover:bg-accent-yellow hover:text-ink-light dark:text-ink-dark dark:hover:bg-accent-limeBright dark:hover:text-ink-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-pill border-2 border-ink-light bg-surface-light px-3 py-1 font-mono text-[11px] font-bold text-ink-light dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark md:inline-flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-lime opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-ink-light bg-accent-lime" />
            </span>
            <span>Immediate joining</span>
          </div>

          <ThemeSwitch />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-chunky border-2 border-ink-light bg-surface-light text-ink-light shadow-brutal-sm dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:shadow-[2px_2px_0px_0px_#FAF7EE] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-2 border-ink-light bg-canvas-light dark:border-ink-dark dark:bg-canvas-dark lg:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {SITE_CONTENT.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                  className="rounded-chunky border-2 border-ink-light bg-surface-light px-4 py-2.5 font-mono text-sm font-bold uppercase text-ink-light shadow-brutal-sm transition-colors hover:bg-accent-yellow active:translate-x-[1px] active:translate-y-[1px] dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
