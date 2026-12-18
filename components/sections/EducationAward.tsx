"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationAward() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionHeader
        number="07"
        annotation="// recognition & degree"
        title="Credentials."
        accent="coral"
        align="left"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Award Sticker Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35 }}
          className="wb-card flex flex-col justify-between bg-accent-yellow p-6 text-ink-light dark:bg-accent-yellowBright dark:text-ink-light sm:p-8 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-pill border-2 border-ink-light bg-surface-light px-3.5 py-1 font-mono text-xs font-bold text-ink-light shadow-brutal-sm">
              <Award className="h-4 w-4" aria-hidden="true" />
              Recognition
            </span>
            <span className="font-mono text-xs font-bold uppercase">
              {"// 2025–26"}
            </span>
          </div>

          <div className="mt-6">
            <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {SITE_CONTENT.award.title}
            </h3>
            <p className="mt-2 font-mono text-sm font-bold">
              {SITE_CONTENT.award.organization}
            </p>
            <p className="mt-3 max-w-xl text-sm font-medium text-ink-light/85 sm:text-base">
              {SITE_CONTENT.award.note}
            </p>
          </div>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="wb-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-pill border-2 border-ink-light bg-accent-cobalt px-3.5 py-1 font-mono text-xs font-bold text-white shadow-brutal-sm dark:border-ink-dark">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </span>
            <span className="wb-annotation">{SITE_CONTENT.education.period}</span>
          </div>

          <div className="mt-6">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
              {SITE_CONTENT.education.degree}
            </h3>
            <p className="mt-2 text-base font-bold text-ink-light dark:text-ink-dark">
              {SITE_CONTENT.education.institution}
            </p>
            <p className="mt-1 font-mono text-xs font-bold text-ink-mutedLight dark:text-ink-mutedDark">
              {SITE_CONTENT.education.location} · {SITE_CONTENT.education.period}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
