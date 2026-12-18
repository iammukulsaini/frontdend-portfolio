"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { ACCENT_TOKENS } from "@/lib/accents";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsMatrix() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <SectionHeader
            number="05"
            annotation="// tools & capabilities"
            title="Frontend engineering toolbox."
            subtitle="Six focused domains covering UI frameworks, styling, state & API integration, rendering speed, payment SDKs, and workflow tooling."
            accent="yellow"
            align="left"
          />
        </div>

        <div className="mb-10 w-full md:w-72">
          <label htmlFor="skill-search" className="sr-only">
            Filter skills
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mutedLight dark:text-ink-mutedDark"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Highlight skill (e.g. Next.js)..."
              className="w-full rounded-chunky border-2 border-ink-light bg-surface-light py-2.5 pl-10 pr-4 font-mono text-xs font-bold text-ink-light shadow-brutal-sm placeholder:text-ink-mutedLight dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:placeholder:text-ink-mutedDark"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SITE_CONTENT.skillGroups.map((group, idx) => {
          const token = ACCENT_TOKENS[group.accent];
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`wb-card-interactive flex flex-col justify-between p-6 ${token.shadowHover}`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2 border-b-2 border-ink-light/15 pb-3 dark:border-ink-dark/15">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 rounded-sm border-2 border-ink-light dark:border-ink-dark ${token.dot}`}
                    />
                    <h3 className="font-display text-xl font-extrabold text-ink-light dark:text-ink-dark">
                      {group.title}
                    </h3>
                  </div>
                  <span className="wb-annotation">{group.annotation}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isMatch =
                      trimmed.length > 0 &&
                      skill.toLowerCase().includes(trimmed);
                    const isDimmed = trimmed.length > 0 && !isMatch;

                    return (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 450, damping: 24 }}
                        className={`cursor-default rounded-chunky border-2 border-ink-light px-3 py-1.5 font-mono text-xs font-bold transition-all dark:border-ink-dark ${
                          isMatch
                            ? `${token.bg} ${token.textOnSolid} shadow-brutal-sm`
                            : isDimmed
                              ? "bg-surface-mutedLight/50 text-ink-mutedLight opacity-40 dark:bg-surface-mutedDark/40 dark:text-ink-mutedDark"
                              : "bg-surface-mutedLight text-ink-light hover:bg-accent-lime hover:text-ink-light dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-limeBright dark:hover:text-ink-light"
                        }`}
                      >
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 font-mono text-[11px] font-bold text-ink-mutedLight dark:text-ink-mutedDark">
                {group.items.length} capabilities
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
