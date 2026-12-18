import type { AccentColor } from "@/data/content";

export const ACCENT_TOKENS: Record<
  AccentColor,
  {
    bg: string;
    bgSolid: string;
    textOnSolid: string;
    badge: string;
    border: string;
    shadowHover: string;
    dot: string;
    glowText: string;
  }
> = {
  lime: {
    bg: "bg-accent-lime dark:bg-accent-limeBright",
    bgSolid: "#C6FF3D",
    textOnSolid: "text-ink-light",
    badge:
      "bg-accent-lime text-ink-light border-2 border-ink-light dark:bg-accent-limeBright dark:text-ink-light dark:border-ink-dark",
    border: "border-accent-lime dark:border-accent-limeBright",
    shadowHover:
      "hover:shadow-[6px_6px_0px_0px_#C6FF3D] dark:hover:shadow-[6px_6px_0px_0px_#D4FF5E,0_0_24px_rgba(212,255,94,0.22)]",
    dot: "bg-accent-lime dark:bg-accent-limeBright",
    glowText: "text-ink-light dark:text-accent-limeBright",
  },
  coral: {
    bg: "bg-accent-coral dark:bg-accent-coralBright",
    bgSolid: "#FF5A4F",
    textOnSolid: "text-ink-light",
    badge:
      "bg-accent-coral text-ink-light border-2 border-ink-light dark:bg-accent-coralBright dark:text-ink-light dark:border-ink-dark",
    border: "border-accent-coral dark:border-accent-coralBright",
    shadowHover:
      "hover:shadow-[6px_6px_0px_0px_#FF5A4F] dark:hover:shadow-[6px_6px_0px_0px_#FF7066,0_0_24px_rgba(255,112,102,0.22)]",
    dot: "bg-accent-coral dark:bg-accent-coralBright",
    glowText: "text-accent-coral dark:text-accent-coralBright",
  },
  cobalt: {
    bg: "bg-accent-cobalt dark:bg-accent-cobalt",
    bgSolid: "#2F5BFF",
    textOnSolid: "text-white",
    badge:
      "bg-accent-cobalt text-white border-2 border-ink-light dark:bg-accent-cobalt dark:text-white dark:border-ink-dark",
    border: "border-accent-cobalt dark:border-accent-cobaltBright",
    shadowHover:
      "hover:shadow-[6px_6px_0px_0px_#2F5BFF] dark:hover:shadow-[6px_6px_0px_0px_#5278FF,0_0_24px_rgba(82,120,255,0.28)]",
    dot: "bg-accent-cobalt dark:bg-accent-cobaltBright",
    glowText: "text-accent-cobalt dark:text-accent-cobaltBright",
  },
  yellow: {
    bg: "bg-accent-yellow dark:bg-accent-yellowBright",
    bgSolid: "#FFD21F",
    textOnSolid: "text-ink-light",
    badge:
      "bg-accent-yellow text-ink-light border-2 border-ink-light dark:bg-accent-yellowBright dark:text-ink-light dark:border-ink-dark",
    border: "border-accent-yellow dark:border-accent-yellowBright",
    shadowHover:
      "hover:shadow-[6px_6px_0px_0px_#FFD21F] dark:hover:shadow-[6px_6px_0px_0px_#FFDC4D,0_0_24px_rgba(255,220,77,0.22)]",
    dot: "bg-accent-yellow dark:bg-accent-yellowBright",
    glowText: "text-ink-light dark:text-accent-yellowBright",
  },
};
