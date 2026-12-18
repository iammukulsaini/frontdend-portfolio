"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Award, Download, Mail, MapPin } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Typographic statement & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-pill border-2 border-ink-light bg-accent-yellow px-3.5 py-1 font-mono text-xs font-bold text-ink-light shadow-brutal-sm dark:border-ink-dark">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONTENT.profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-pill border-2 border-ink-light bg-surface-light px-3.5 py-1 font-mono text-xs font-bold text-ink-light shadow-brutal-sm dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark">
              {SITE_CONTENT.profile.availability}
            </span>
            {/* <span className="wb-annotation">{"// portfolio v2026"}</span> */}
          </div>

          <p className="mb-3 font-mono text-sm font-bold uppercase tracking-wider text-accent-cobalt dark:text-accent-limeBright">
            {SITE_CONTENT.profile.name} — {SITE_CONTENT.profile.title}
          </p>

          <h1 className="font-display text-hero-fluid font-extrabold text-ink-light dark:text-ink-dark">
            I build{" "}
            <span className="relative inline-block px-2.5 py-1 leading-[1.05]">
              <span className="relative z-10 text-ink-light">fast, secure</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-0 -rotate-1 rounded-chunky border-2 border-ink-light bg-accent-lime dark:border-ink-dark dark:bg-accent-limeBright"
              />
            </span>{" "}
            web interfaces, from{" "}
            <span className="underline decoration-accent-coral decoration-[5px] underline-offset-[6px] dark:decoration-accent-coralBright">
              pixel
            </span>{" "}
            to{" "}
            <span className="inline-block rounded-chunky border-2 border-ink-light bg-accent-cobalt px-3 py-0.5 text-white shadow-brutal-sm dark:border-ink-dark">
              production.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark md:text-xl">
            4+ years crafting responsive React.js, Next.js &amp; Angular
            applications across fintech, healthcare, and e-commerce—including
            role-based payment dashboards and PCI-aware iframe SDKs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#projects"
              cursorLabel="WORK"
              className="bg-accent-lime px-6 py-3.5 text-base text-ink-light shadow-brutal hover:bg-accent-yellow dark:bg-accent-limeBright dark:text-ink-light dark:shadow-[4px_4px_0px_0px_#FAF7EE] dark:hover:bg-accent-yellowBright"
            >
              <span>View my work</span>
              <ArrowDownRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={SITE_CONTENT.profile.resumeUrl}
              download="Mukul Saini - Frontend Developer Resume.pdf"
              cursorLabel="PDF"
              className="bg-surface-light px-6 py-3.5 text-base text-ink-light shadow-brutal hover:bg-surface-mutedLight dark:bg-surface-dark dark:text-ink-dark dark:shadow-[4px_4px_0px_0px_#FAF7EE] dark:hover:bg-surface-mutedDark"
            >
              <Download className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>Download resume</span>
            </MagneticButton>

            <MagneticButton
              href="#contact"
              cursorLabel="PING"
              className="bg-accent-coral px-6 py-3.5 text-base text-ink-light shadow-brutal hover:bg-accent-coralBright dark:shadow-[4px_4px_0px_0px_#FAF7EE]"
            >
              <Mail className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>Say hello</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right: Tactile Workbench Spec Board */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-4"
        >
          <div className="wb-card relative overflow-hidden p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b-2 border-ink-light/15 pb-3 dark:border-ink-dark/15">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full border-2 border-ink-light bg-accent-coral dark:border-ink-dark" />
                <span className="h-3 w-3 rounded-full border-2 border-ink-light bg-accent-yellow dark:border-ink-dark" />
                <span className="h-3 w-3 rounded-full border-2 border-ink-light bg-accent-lime dark:border-ink-dark" />
              </div>
              <span className="font-mono text-xs font-bold text-ink-mutedLight dark:text-ink-mutedDark">
                bench_spec.tsx
              </span>
            </div>

            <div className="overflow-hidden rounded-chunky border-2 border-ink-light bg-canvas-light dark:border-ink-dark dark:bg-canvas-dark">
              <Image
                src="/workbench-blueprint.svg"
                alt="Workbench blueprint connecting UI and State (React, Next.js, TypeScript) to Payment SDK (Iframe and tsup)"
                width={320}
                height={200}
                priority
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-chunky border-2 border-ink-light bg-accent-yellow/35 px-3 py-2 dark:border-ink-dark dark:bg-accent-yellow/15">
                <span className="flex items-center gap-2 font-mono text-xs font-bold text-ink-light dark:text-ink-dark">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE_CONTENT.award.title}
                </span>
                <span className="font-mono text-[11px] font-bold text-ink-mutedLight dark:text-ink-mutedDark">
                  Pinesucceed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="rounded-chunky border-2 border-ink-light bg-surface-mutedLight p-2.5 dark:border-ink-dark dark:bg-surface-mutedDark">
                  <div className="text-[10px] uppercase text-ink-mutedLight dark:text-ink-mutedDark">
                    Core Stack
                  </div>
                  <div className="mt-0.5 font-bold text-ink-light dark:text-ink-dark">
                    React · Next · TS
                  </div>
                </div>
                <div className="rounded-chunky border-2 border-ink-light bg-surface-mutedLight p-2.5 dark:border-ink-dark dark:bg-surface-mutedDark">
                  <div className="text-[10px] uppercase text-ink-mutedLight dark:text-ink-mutedDark">
                    Domain Focus
                  </div>
                  <div className="mt-0.5 font-bold text-ink-light dark:text-ink-dark">
                    Fintech &amp; SDKs
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tilted sticker annotation */}
          <div className="mt-3 flex justify-end lg:absolute lg:-bottom-4 lg:-right-2 lg:mt-0">
            <span className="inline-block rotate-2 rounded-chunky border-2 border-ink-light bg-accent-cobalt px-3 py-1 font-mono text-xs font-bold text-white shadow-brutal-sm dark:border-ink-dark">
              {"// built with Next.js 15 + TS"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
