"use client";

import { motion } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { ACCENT_TOKENS } from "@/lib/accents";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function StatsStrip() {
  return (
    <section
      aria-label="Key milestones and metrics"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-chunky border-2 border-ink-light bg-accent-yellow px-2.5 py-0.5 font-mono text-xs font-bold text-ink-light shadow-brutal-sm dark:border-ink-dark">
            01
          </span>
          <span className="wb-annotation">{"// workbench ledger"}</span>
        </div>
        <span className="hidden font-mono text-xs text-ink-mutedLight dark:text-ink-mutedDark sm:inline">
          verified production output
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {SITE_CONTENT.stats.map((stat, idx) => {
          const token = ACCENT_TOKENS[stat.accent];
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="wb-card flex flex-col justify-between p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 shrink-0 rounded-full border-2 border-ink-light dark:border-ink-dark ${token.dot}`}
                />
                <span className="font-mono text-[11px] font-bold text-ink-mutedLight dark:text-ink-mutedDark">
                  {stat.note}
                </span>
              </div>

              <div className="my-3 font-display text-4xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="text-sm font-bold leading-snug text-ink-light dark:text-ink-dark">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
