"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Link from "next/link";

interface MagneticBaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}

type MagneticButtonProps = MagneticBaseProps &
  (
    | {
        href: string;
        download?: boolean | string;
        target?: string;
        rel?: string;
        onClick?: () => void;
        type?: never;
      }
    | {
        href?: undefined;
        type?: "button" | "submit" | "reset";
        disabled?: boolean;
        onClick?: () => void;
      }
  );

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = "", strength = 0.16, cursorLabel } = props;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawX.set((e.clientX - centerX) * strength);
    rawY.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-chunky border-2 border-ink-light font-display font-bold tracking-tight transition-[background-color,box-shadow,transform] duration-150 ease-out hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] dark:border-ink-dark " +
    className;

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {props.href !== undefined ? (
        props.download || props.href.startsWith("http") || props.href.startsWith("mailto:") || props.href.startsWith("tel:") ? (
          <a
            href={props.href}
            download={props.download}
            target={props.target}
            rel={props.rel}
            onClick={props.onClick}
            data-cursor-label={cursorLabel}
            className={baseClasses}
          >
            {children}
          </a>
        ) : (
          <Link
            href={props.href}
            onClick={props.onClick}
            data-cursor-label={cursorLabel}
            className={baseClasses}
          >
            {children}
          </Link>
        )
      ) : (
        <button
          type={props.type ?? "button"}
          disabled={props.disabled}
          onClick={props.onClick}
          data-cursor-label={cursorLabel}
          className={baseClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
