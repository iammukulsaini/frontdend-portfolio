"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { SITE_CONTENT, type ProjectItem } from "@/data/content";
import { ACCENT_TOKENS } from "@/lib/accents";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";

const CATEGORIES = ["All", "E-Commerce", "Healthcare", "Food & Ops", "Fintech"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function getBentoSpanClass(index: number, isFiltered: boolean): string {
  if (isFiltered) {
    return "md:col-span-6 lg:col-span-4";
  }
  switch (index) {
    case 0:
      return "md:col-span-6 lg:col-span-7";
    case 1:
      return "md:col-span-6 lg:col-span-5";
    case 2:
      return "md:col-span-6 lg:col-span-5";
    case 3:
      return "md:col-span-6 lg:col-span-7";
    case 4:
    case 5:
      return "md:col-span-6 lg:col-span-6";
    default:
      return "md:col-span-6 lg:col-span-4";
  }
}

function ProjectBentoCard({
  project,
  spanClass,
  index,
}: {
  project: ProjectItem;
  spanClass: string;
  index: number;
}) {
  const token = ACCENT_TOKENS[project.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className={spanClass}
    >
      <TiltCard maxTilt={2}>
        <div
          className={`wb-card-interactive flex h-full flex-col justify-between p-6 ${token.shadowHover}`}
          data-cursor-label="CASE"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm ${token.badge}`}
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                {project.category}
              </span>
              <span className="wb-annotation">{project.annotation}</span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark">
                {project.title}
              </h3>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-chunky border-2 border-ink-light bg-surface-mutedLight text-ink-light dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wide text-accent-cobalt dark:text-accent-limeBright">
              Role: {project.role}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark sm:text-base">
              {project.summary}
            </p>

            <ul className="mt-4 space-y-1.5">
              {project.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-xs font-medium text-ink-light dark:text-ink-dark sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full border border-ink-light dark:border-ink-dark ${token.dot}`}
                  />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-ink-light/10 pt-4 dark:border-ink-dark/15">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-chunky border-2 border-ink-light bg-surface-mutedLight px-2.5 py-1 font-mono text-[11px] font-bold text-ink-light dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export function ProjectsBento() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleProjects =
    filter === "All"
      ? SITE_CONTENT.projects
      : SITE_CONTENT.projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionHeader
        number="04"
        annotation="// shipped frontend work"
        title="Selected work across 3 industries."
        subtitle="Fintech payment dashboards, multi-portal healthcare apps, and high-traffic e-commerce—built with React, Next.js, Angular, and TypeScript."
        accent="lime"
      />

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="mb-8 flex flex-wrap gap-2.5"
      >
        {CATEGORIES.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(category)}
              className={`relative rounded-pill border-2 border-ink-light px-4 py-1.5 font-mono text-xs font-bold transition-colors dark:border-ink-dark ${
                active
                  ? "bg-accent-lime text-ink-light shadow-brutal-sm dark:bg-accent-limeBright dark:text-ink-light"
                  : "bg-surface-light text-ink-light hover:bg-surface-mutedLight dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-surface-mutedDark"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {visibleProjects.map((project, idx) => (
          <ProjectBentoCard
            key={project.id}
            project={project}
            index={idx}
            spanClass={getBentoSpanClass(idx, filter !== "All")}
          />
        ))}
      </div>
    </section>
  );
}
