"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Layers, Terminal } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

const STACK_LAYERS = [
  {
    id: "ui",
    layer: "01 · UI & Rendering",
    title: "Responsive, SEO-ready interfaces",
    detail:
      "React.js, Next.js (SSR/CSR), Angular, TypeScript, JavaScript (ES6+), HTML5, CSS3, Chakra UI & Tailwind CSS.",
    chip: "// presentation layer",
  },
  {
    id: "state",
    layer: "02 · State & Architecture",
    title: "Component-driven state & portals",
    detail:
      "Redux, React Hooks, multi-portal routing, role-based merchant views, and Angular-to-Next.js migrations.",
    chip: "// client architecture",
  },
  {
    id: "sdk",
    layer: "03 · Payment SDKs & Auth",
    title: "Iframe widgets & session security",
    detail:
      "NPM package development (tsup), hosted iframe payment screens, single-use tokens & PCI-DSS UI practices.",
    chip: "// secure checkout",
  },
  {
    id: "speed",
    layer: "04 · Speed & Integration",
    title: "Build velocity & API contracts",
    detail:
      "CRA-to-Vite migrations, REST API & GraphQL integration, payload validation, and frontend performance tuning.",
    chip: "// velocity & APIs",
  },
] as const;

export function AboutSection() {
  const [activeLayer, setActiveLayer] = useState<string>("ui");

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionHeader
        number="02"
        annotation="// background & craft"
        title="Frontend architecture, built for scale."
        subtitle="From component-driven design systems and SSR/CSR storefronts to PCI-aware iframe payment packages."
        accent="cobalt"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Narrative + factual callouts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="wb-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-pill border-2 border-ink-light bg-accent-lime px-3 py-1 font-mono text-xs font-bold text-ink-light dark:border-ink-dark">
                {SITE_CONTENT.award.title}
              </span>
              <span className="rounded-pill border-2 border-ink-light bg-surface-mutedLight px-3 py-1 font-mono text-xs font-bold text-ink-light dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark">
                {SITE_CONTENT.profile.location}
              </span>
            </div>

            <p className="text-lg font-medium leading-relaxed text-ink-light dark:text-ink-dark sm:text-xl">
              {SITE_CONTENT.profile.about}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t-2 border-ink-light/15 pt-6 dark:border-ink-dark/15 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-cobalt dark:text-accent-limeBright"
                aria-hidden="true"
              />
              <div>
                <div className="font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark">
                  Clean UI Craft
                </div>
                <div className="text-xs text-ink-mutedLight dark:text-ink-mutedDark">
                  Component architecture &amp; strict TypeScript
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-coral dark:text-accent-coralBright"
                aria-hidden="true"
              />
              <div>
                <div className="font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark">
                  3 Domains
                </div>
                <div className="text-xs text-ink-mutedLight dark:text-ink-mutedDark">
                  Healthcare, e-commerce &amp; fintech
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Terminal
                className="mt-0.5 h-5 w-5 shrink-0 text-ink-light dark:text-accent-yellowBright"
                aria-hidden="true"
              />
              <div>
                <div className="font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark">
                  Immediate
                </div>
                <div className="text-xs text-ink-mutedLight dark:text-ink-mutedDark">
                  Ready to join and ship quickly
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Interactive 4-Layer Architecture Inspector */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="wb-card flex flex-col justify-between bg-surface-mutedLight p-5 dark:bg-surface-mutedDark sm:p-6 lg:col-span-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-light dark:text-ink-dark">
              Stack Inspector
            </span>
            <span className="wb-annotation">{"// click layer"}</span>
          </div>

          <div className="space-y-2.5">
            {STACK_LAYERS.map((item) => {
              const isOpen = activeLayer === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveLayer(item.id)}
                  aria-expanded={isOpen}
                  className={`w-full rounded-chunky border-2 border-ink-light p-3.5 text-left transition-all dark:border-ink-dark ${
                    isOpen
                      ? "bg-accent-yellow text-ink-light shadow-brutal-sm dark:bg-accent-yellowBright"
                      : "bg-surface-light text-ink-light hover:bg-surface-light/80 dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-surface-dark/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase">
                      {item.layer}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isOpen
                          ? "text-ink-light/80"
                          : "text-ink-mutedLight dark:text-ink-mutedDark"
                      }`}
                    >
                      {item.chip}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-base font-bold">
                    {item.title}
                  </div>
                  {isOpen ? (
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-ink-light/90">
                      {item.detail}
                    </p>
                  ) : null}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
