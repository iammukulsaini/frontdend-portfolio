"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  // Instant 1:1 pointer coordinates for zero-lag core precision
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring-lagged outer workbench ring
  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let lastX = -100;
    let lastY = -100;

    const syncTargetUnderPointer = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      if (!el) {
        setIsTextInput(false);
        setInteractive(false);
        setLabel(null);
        return;
      }

      const textField = el.closest("input, textarea, select, [contenteditable='true']");
      if (textField) {
        setIsTextInput(true);
        setInteractive(false);
        setLabel(null);
        return;
      }
      setIsTextInput(false);

      const interactiveEl = el.closest(
        "a, button, [role='button'], [role='switch'], [role='tab'], [data-cursor-label]"
      ) as HTMLElement | null;

      if (interactiveEl) {
        setInteractive(true);
        setLabel(interactiveEl.getAttribute("data-cursor-label"));
      } else {
        setInteractive(false);
        setLabel(null);
      }
    };

    const refreshFromPoint = () => {
      if (lastX < 0 || lastY < 0) return;
      const el = document.elementFromPoint(lastX, lastY);
      syncTargetUnderPointer(el);
    };

    const onMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      syncTargetUnderPointer(e.target);
    };

    const onDown = () => setPressed(true);
    const onUp = () => {
      setPressed(false);
      window.requestAnimationFrame(refreshFromPoint);
    };

    const onScroll = () => {
      window.requestAnimationFrame(refreshFromPoint);
    };

    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, prefersReduced]);

  if (!enabled || !visible || isTextInput) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Outer spring-damped workbench ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed left-0 top-0"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-[width,height,border-color,background-color,transform] duration-150 ease-out ${
            pressed
              ? "h-6 w-6 scale-90 border-accent-coral bg-accent-coral/20 dark:border-accent-limeBright dark:bg-accent-limeBright/20"
              : interactive
                ? "h-10 w-10 border-ink-light bg-accent-lime/20 dark:border-accent-limeBright dark:bg-accent-limeBright/15"
                : "h-7 w-7 border-ink-light/70 bg-transparent dark:border-ink-dark/70"
          }`}
        />

        {/* Offset corner tag (never blocks hovered text) */}
        <AnimatePresence>
          {label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.85, y: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.12 }}
              className="absolute left-4 top-4 whitespace-nowrap rounded-md border-2 border-ink-light bg-accent-yellow px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink-light shadow-brutal-sm dark:border-ink-dark dark:bg-accent-yellowBright"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Instant 1:1 precision core dot */}
      <motion.div style={{ x: rawX, y: rawY }} className="fixed left-0 top-0">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color] duration-100 ${
            interactive
              ? "h-2 w-2 bg-accent-coral dark:bg-accent-limeBright"
              : "h-2 w-2 bg-ink-light dark:bg-ink-dark"
          }`}
        />
      </motion.div>
    </div>
  );
}
