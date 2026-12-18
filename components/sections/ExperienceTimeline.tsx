"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Briefcase, ChevronDown, Code2 } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { ACCENT_TOKENS } from "@/lib/accents";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceTimeline() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "pinesucceed-2025": true,
    "pinesucceed-2024": true,
    corteams: true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionHeader
        number="06"
        annotation="// career timeline"
        title="Frontend engineering timeline."
        subtitle="Production UI, reusable payment SDKs, and multi-portal delivery—expand or collapse any role."
        accent="cobalt"
      />

      <div className="relative space-y-8 pl-6 sm:pl-8">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-[3px] rounded-full bg-ink-light dark:bg-ink-dark sm:left-3.5"
        />

        {SITE_CONTENT.experiences.map((exp, idx) => {
          const isOpen = Boolean(expandedIds[exp.id]);
          const token = ACCENT_TOKENS[exp.accent];

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] top-7 h-4 w-4 rounded-full border-2 border-ink-light dark:border-ink-dark sm:-left-[26px] ${token.dot}`}
              />

              <div className="wb-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-4 p-6 text-left transition-colors hover:bg-surface-mutedLight/60 dark:hover:bg-surface-mutedDark/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-0.5 font-mono text-xs font-bold shadow-brutal-sm ${token.badge}`}
                      >
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="rounded-pill border-2 border-ink-light bg-surface-mutedLight px-3 py-0.5 font-mono text-xs font-bold text-ink-light dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark">
                        {exp.location}
                      </span>
                      {exp.awardNote ? (
                        <span className="inline-flex items-center gap-1 rounded-pill border-2 border-ink-light bg-accent-yellow px-3 py-0.5 font-mono text-xs font-bold text-ink-light dark:border-ink-dark">
                          <Award className="h-3 w-3" aria-hidden="true" />
                          {exp.awardNote}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-ink-light dark:text-ink-dark">
                      {exp.role} · {exp.company}
                    </h3>
                    {exp.promotionNote ? (
                      <p className="mt-1 font-mono text-xs font-bold text-accent-cobalt dark:text-accent-limeBright">
                        {`// ${exp.promotionNote}`}
                      </p>
                    ) : null}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-chunky border-2 border-ink-light bg-surface-light px-3 py-1.5 font-mono text-xs font-bold text-ink-light shadow-brutal-sm dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark sm:self-center">
                    <span>{isOpen ? "Collapse" : "Expand"}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t-2 border-ink-light/15 dark:border-ink-dark/15"
                    >
                      <div className="p-6">
                        <div className="mb-4 flex items-center gap-2">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-chunky border-2 border-ink-light dark:border-ink-dark ${token.badge}`}
                          >
                            <Code2 className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-light dark:text-ink-dark">
                            Key Frontend Contributions
                          </h4>
                        </div>
                        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          {exp.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-chunky border-2 border-ink-light/15 bg-surface-mutedLight/55 p-3.5 text-sm leading-relaxed text-ink-light dark:border-ink-dark/15 dark:bg-surface-mutedDark/40 dark:text-ink-dark"
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-2 h-2 w-2 shrink-0 rounded-sm border border-ink-light dark:border-ink-dark ${token.dot}`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
