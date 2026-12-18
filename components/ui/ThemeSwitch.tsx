"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-10 w-[84px] rounded-pill border-2 border-ink-light bg-surface-mutedLight dark:border-ink-dark dark:bg-surface-mutedDark"
      />
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={handleToggle}
      data-cursor-label={isDark ? "LIGHT" : "DARK"}
      className="group relative inline-flex h-10 w-[84px] items-center rounded-pill border-2 border-ink-light bg-surface-mutedLight p-1 shadow-brutal-sm transition-colors hover:bg-accent-yellow/30 dark:border-ink-dark dark:bg-surface-mutedDark dark:shadow-[2px_2px_0px_0px_#FAF7EE] dark:hover:bg-accent-cobalt/30"
    >
      <span className="sr-only">
        {isDark ? "Dark mode enabled" : "Light mode enabled"}
      </span>
      <span className="pointer-events-none flex w-full items-center justify-between px-1.5 font-mono text-[10px] font-bold uppercase text-ink-light dark:text-ink-dark">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={`absolute top-1 flex h-7 w-9 items-center justify-center rounded-pill border-2 border-ink-light shadow-sm dark:border-ink-dark ${
          isDark
            ? "right-1 bg-accent-limeBright text-ink-light"
            : "left-1 bg-accent-yellow text-ink-light"
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
        )}
      </motion.span>
    </button>
  );
}
