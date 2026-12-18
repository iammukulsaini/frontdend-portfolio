"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      reset();
    } catch {
      setServerError("Network error while sending message. Please use direct email.");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTENT.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-24 lg:px-8"
    >
      <SectionHeader
        number="08"
        annotation="// say hello"
        title="Let's build something solid."
        subtitle="Available for immediate joining in Jaipur or remote frontend engineering roles."
        accent="lime"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct channels */}
        <div className="space-y-4 lg:col-span-12">
          <div className="wb-card bg-surface-mutedLight p-6 dark:bg-surface-mutedDark">
            <div className="font-mono text-xs font-bold uppercase text-ink-mutedLight dark:text-ink-mutedDark">
              {"// direct lines"}
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-ink-light dark:text-ink-dark">
              Prefer a direct ping?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-mutedLight dark:text-ink-mutedDark">
              Reach out directly via email or phone, or drop a note in the workbench form.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${SITE_CONTENT.profile.email}`}
                  className="inline-flex flex-1 items-center gap-2.5 rounded-chunky border-2 border-ink-light bg-accent-lime px-4 py-3 font-mono text-xs font-bold text-ink-light shadow-brutal-sm transition-transform hover:-translate-y-0.5 dark:border-ink-dark sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{SITE_CONTENT.profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-chunky border-2 border-ink-light bg-surface-light px-3.5 py-3 font-mono text-xs font-bold text-ink-light shadow-brutal-sm hover:bg-accent-yellow dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${SITE_CONTENT.profile.phone}`}
                className="flex items-center gap-2.5 rounded-chunky border-2 border-ink-light bg-surface-light px-4 py-3 font-mono text-xs font-bold text-ink-light shadow-brutal-sm transition-transform hover:-translate-y-0.5 hover:bg-accent-yellow dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>+91 {SITE_CONTENT.profile.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 rounded-chunky border-2 border-ink-light bg-surface-light px-4 py-3 font-mono text-xs font-bold text-ink-light dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-accent-coral" aria-hidden="true" />
                <span>
                  {SITE_CONTENT.profile.location} · {SITE_CONTENT.profile.availability}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        {/* <div className="wb-card p-6 sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex min-h-[340px] flex-col items-center justify-center rounded-chunky border-2 border-ink-light bg-accent-lime/35 p-8 text-center dark:border-ink-dark dark:bg-accent-limeBright/15"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.08 }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink-light bg-accent-lime text-ink-light shadow-brutal dark:border-ink-dark"
                >
                  <CheckCircle2 className="h-8 w-8 stroke-[2.5]" aria-hidden="true" />
                </motion.div>
                <h3 className="font-display text-2xl font-extrabold text-ink-light dark:text-ink-dark">
                  Message dispatched!
                </h3>
                <p className="mt-2 max-w-md text-sm text-ink-mutedLight dark:text-ink-mutedDark">
                  Thanks for reaching out. Mukul will get back to you at your email soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-chunky border-2 border-ink-light bg-surface-light px-5 py-2.5 font-mono text-xs font-bold text-ink-light shadow-brutal-sm hover:bg-accent-yellow dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Verma"
                      aria-invalid={Boolean(errors.name)}
                      {...register("name")}
                      className="w-full rounded-chunky border-2 border-ink-light bg-canvas-light px-4 py-3 text-sm font-medium text-ink-light placeholder:text-ink-mutedLight/70 dark:border-ink-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-ink-mutedDark/60"
                    />
                    {errors.name ? (
                      <p role="alert" className="mt-1.5 font-mono text-xs font-bold text-accent-coral">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                      className="w-full rounded-chunky border-2 border-ink-light bg-canvas-light px-4 py-3 text-sm font-medium text-ink-light placeholder:text-ink-mutedLight/70 dark:border-ink-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-ink-mutedDark/60"
                    />
                    {errors.email ? (
                      <p role="alert" className="mt-1.5 font-mono text-xs font-bold text-accent-coral">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Frontend Engineer opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    {...register("subject")}
                    className="w-full rounded-chunky border-2 border-ink-light bg-canvas-light px-4 py-3 text-sm font-medium text-ink-light placeholder:text-ink-mutedLight/70 dark:border-ink-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-ink-mutedDark/60"
                  />
                  {errors.subject ? (
                    <p role="alert" className="mt-1.5 font-mono text-xs font-bold text-accent-coral">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase text-ink-light dark:text-ink-dark"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Share a quick note about your team, project, or role..."
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                    className="w-full resize-y rounded-chunky border-2 border-ink-light bg-canvas-light px-4 py-3 text-sm font-medium text-ink-light placeholder:text-ink-mutedLight/70 dark:border-ink-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-ink-mutedDark/60"
                  />
                  {errors.message ? (
                    <p role="alert" className="mt-1.5 font-mono text-xs font-bold text-accent-coral">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                {serverError ? (
                  <div
                    role="alert"
                    className="rounded-chunky border-2 border-ink-light bg-accent-coral/25 px-4 py-2.5 font-mono text-xs font-bold text-ink-light dark:border-ink-dark dark:text-ink-dark"
                  >
                    {serverError}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="wb-annotation">{"// Zod + Route Handler (/api/contact)"}</span>
                  <MagneticButton
                    type="submit"
                    disabled={isSubmitting}
                    cursorLabel="SEND"
                    className="bg-accent-cobalt px-6 py-3 text-sm text-white shadow-brutal hover:bg-accent-cobaltBright disabled:opacity-65 dark:shadow-[4px_4px_0px_0px_#FAF7EE]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send message</span>
                      </>
                    )}
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div> */}
      </div>
    </section>
  );
}
