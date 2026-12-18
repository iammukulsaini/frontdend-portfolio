"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  GripHorizontal,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

/* -------------------------------------------------------------------------- */
/* Widget 1: Tactile Switchboard                                              */
/* -------------------------------------------------------------------------- */
function TactileSwitchboard() {
  const [switches, setSwitches] = useState({
    ssr: true,
    sessionAuth: true,
    strictTypes: true,
  });

  const toggle = (key: keyof typeof switches) => {
    setSwitches((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeCount = Object.values(switches).filter(Boolean).length;

  const items: {
    key: keyof typeof switches;
    label: string;
    detail: string;
    color: string;
  }[] = [
    {
      key: "ssr",
      label: "SSR / CSR Render",
      detail: "SEO-ready Next.js storefront",
      color: "bg-accent-lime",
    },
    {
      key: "sessionAuth",
      label: "Single-Use Tokens",
      detail: "PCI-aware iframe session guard",
      color: "bg-accent-yellow",
    },
    {
      key: "strictTypes",
      label: "TS Strict Mode",
      detail: "Zero implicit any",
      color: "bg-accent-coral",
    },
  ];

  return (
    <div className="wb-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-pill border-2 border-ink-light bg-accent-lime px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-light dark:border-ink-dark">
            {"// React + Framer Motion"}
          </span>
          <span className="font-mono text-xs font-bold text-ink-mutedLight dark:text-ink-mutedDark">
            {activeCount}/3 active
          </span>
        </div>

        <h3 className="font-display text-xl font-extrabold text-ink-light dark:text-ink-dark">
          Tactile Switchboard
        </h3>
        <p className="mt-1 text-sm text-ink-mutedLight dark:text-ink-mutedDark">
          Spring-loaded controls with live config feedback.
        </p>

        <div className="mt-5 space-y-3">
          {items.map((item) => {
            const on = switches[item.key];
            return (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-chunky border-2 border-ink-light bg-surface-mutedLight px-3.5 py-2.5 dark:border-ink-dark dark:bg-surface-mutedDark"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-ink-light dark:text-ink-dark">
                    {item.label}
                  </div>
                  <div className="text-xs text-ink-mutedLight dark:text-ink-mutedDark">
                    {item.detail}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Toggle ${item.label}`}
                  onClick={() => toggle(item.key)}
                  className={`relative flex h-8 w-14 shrink-0 items-center rounded-pill border-2 border-ink-light p-1 transition-colors dark:border-ink-dark ${
                    on
                      ? item.color
                      : "bg-surface-light dark:bg-surface-dark"
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: "spring", stiffness: 550, damping: 30 }}
                    className={`h-5 w-5 rounded-full border-2 border-ink-light bg-surface-light shadow-sm dark:border-ink-dark ${
                      on ? "ml-auto" : "mr-auto"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 rounded-chunky border-2 border-ink-light bg-ink-light px-3.5 py-2.5 font-mono text-xs text-accent-lime dark:border-ink-dark">
        $ status: {activeCount === 3 ? "production-ready ✓" : `${activeCount} checks enabled`}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Widget 2: Draggable Card Stack                                             */
/* -------------------------------------------------------------------------- */
const STACK_CARDS = [
  {
    id: "card-1",
    tag: "BUILD SPEED",
    title: "CRA → Vite Migration",
    note: "Faster local builds & improved page load speed",
    bg: "bg-accent-yellow",
  },
  {
    id: "card-2",
    tag: "MIGRATION",
    title: "Angular → Next.js",
    note: "HelpNow Admin Panel rebuilt in TypeScript",
    bg: "bg-accent-lime",
  },
  {
    id: "card-3",
    tag: "NPM SDK",
    title: "Iframe Payment Package",
    note: "Hosted payment screen built with Next.js & tsup",
    bg: "bg-accent-coral",
  },
  {
    id: "card-4",
    tag: "MULTI-PORTAL",
    title: "Role-Based Dashboards",
    note: "Isolated merchant logins & permissioned views",
    bg: "bg-surface-light",
  },
];

function DraggableCardStack() {
  const [cards, setCards] = useState(STACK_CARDS);

  const cycleTopCard = () => {
    setCards((prev) => {
      if (prev.length <= 1) return STACK_CARDS;
      const [first, ...rest] = prev;
      return first ? [...rest, first] : prev;
    });
  };

  return (
    <div className="wb-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-pill border-2 border-ink-light bg-accent-coral px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-light dark:border-ink-dark">
            {"// Drag Gesture + Spring"}
          </span>
          <button
            type="button"
            onClick={() => setCards(STACK_CARDS)}
            aria-label="Reset card stack"
            className="inline-flex items-center gap-1 rounded-pill border-2 border-ink-light bg-surface-mutedLight px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-light transition-colors hover:bg-accent-yellow dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>

        <h3 className="font-display text-xl font-extrabold text-ink-light dark:text-ink-dark">
          Draggable Sticker Stack
        </h3>
        <p className="mt-1 text-sm text-ink-mutedLight dark:text-ink-mutedDark">
          Swipe the top card sideways or tap Next.
        </p>
      </div>

      <div className="relative my-5 h-44 w-full select-none">
        <AnimatePresence initial={false}>
          {cards.slice(0, 3).map((card, index) => {
            const isTop = index === 0;
            return (
              <motion.div
                key={card.id}
                style={{
                  zIndex: cards.length - index,
                }}
                initial={{ scale: 0.94, y: 14, opacity: 0 }}
                animate={{
                  scale: 1 - index * 0.04,
                  y: index * 10,
                  rotate: index === 0 ? 0 : index === 1 ? -1.5 : 1.5,
                  opacity: 1,
                }}
                exit={{ x: 220, opacity: 0, rotate: 12 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 70) {
                    cycleTopCard();
                  }
                }}
                data-cursor-label={isTop ? "DRAG" : undefined}
                className={`absolute inset-x-0 top-0 flex h-36 flex-col justify-between rounded-card border-2 border-ink-light p-4 text-ink-light shadow-brutal dark:border-ink-dark ${card.bg} ${
                  isTop ? "cursor-grab active:cursor-grabbing" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-pill border-2 border-ink-light bg-surface-light px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-light">
                    {card.tag}
                  </span>
                  <GripHorizontal className="h-4 w-4 text-ink-light/70" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold leading-tight">
                    {card.title}
                  </div>
                  <div className="mt-1 text-xs font-medium text-ink-light/80">
                    {card.note}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={cycleTopCard}
        className="inline-flex w-full items-center justify-center gap-2 rounded-chunky border-2 border-ink-light bg-surface-mutedLight py-2 font-mono text-xs font-bold text-ink-light transition-colors hover:bg-accent-lime dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-limeBright dark:hover:text-ink-light"
      >
        <span>Cycle top card</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Widget 3: Skeleton-to-Content Loader                                       */
/* -------------------------------------------------------------------------- */
function SkeletonLoaderDemo() {
  const [loading, setLoading] = useState(false);

  const replayLoad = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 950);
  };

  return (
    <div className="wb-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-pill border-2 border-ink-light bg-accent-cobalt px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:border-ink-dark">
            {"// Async State + Tailwind"}
          </span>
          <button
            type="button"
            onClick={replayLoad}
            disabled={loading}
            className="inline-flex items-center gap-1 rounded-pill border-2 border-ink-light bg-surface-mutedLight px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-light transition-colors hover:bg-accent-yellow disabled:opacity-60 dark:border-ink-dark dark:bg-surface-mutedDark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
          >
            <RefreshCw
              className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {loading ? "Loading..." : "Refetch"}
          </button>
        </div>

        <h3 className="font-display text-xl font-extrabold text-ink-light dark:text-ink-dark">
          Skeleton-to-Live Hydration
        </h3>
        <p className="mt-1 text-sm text-ink-mutedLight dark:text-ink-mutedDark">
          Zero layout shift between loading placeholder and payload.
        </p>

        <div className="mt-5 rounded-chunky border-2 border-ink-light bg-surface-mutedLight p-4 dark:border-ink-dark dark:bg-surface-mutedDark">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
                aria-busy="true"
                aria-label="Loading preview payload"
              >
                <div className="flex items-center justify-between">
                  <div className="h-5 w-28 animate-pulse rounded-md bg-ink-light/15 dark:bg-ink-dark/20" />
                  <div className="h-5 w-16 animate-pulse rounded-pill bg-ink-light/15 dark:bg-ink-dark/20" />
                </div>
                <div className="h-4 w-full animate-pulse rounded-md bg-ink-light/15 dark:bg-ink-dark/20" />
                <div className="h-4 w-3/4 animate-pulse rounded-md bg-ink-light/15 dark:bg-ink-dark/20" />
                <div className="flex gap-2 pt-1">
                  <div className="h-6 w-16 animate-pulse rounded-pill bg-ink-light/15 dark:bg-ink-dark/20" />
                  <div className="h-6 w-20 animate-pulse rounded-pill bg-ink-light/15 dark:bg-ink-dark/20" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="loaded"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-ink-light dark:text-ink-dark">
                    POST /checkout/session
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-pill border border-ink-light bg-accent-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink-light">
                    200 OK
                  </span>
                </div>
                <p className="text-sm font-medium text-ink-light dark:text-ink-dark">
                  Iframe payment screen mounted. Single-use session token &amp; TTL active.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="rounded-pill border border-ink-light bg-surface-light px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-light dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark">
                    Next.js + tsup
                  </span>
                  <span className="rounded-pill border border-ink-light bg-accent-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-light">
                    PCI-aware UI
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        onClick={replayLoad}
        disabled={loading}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-chunky border-2 border-ink-light bg-surface-light py-2 font-mono text-xs font-bold text-ink-light transition-colors hover:bg-accent-yellow disabled:opacity-60 dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Simulate network fetch</span>
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Widget 4: Mini Workbench Kanban                                            */
/* -------------------------------------------------------------------------- */
type KanbanColumn = "todo" | "doing" | "done";

interface KanbanTask {
  id: string;
  title: string;
  column: KanbanColumn;
}

const INITIAL_TASKS: KanbanTask[] = [
  { id: "k1", title: "Audit responsive UI", column: "todo" },
  { id: "k2", title: "Ship iframe payment SDK", column: "doing" },
  { id: "k3", title: "Migrate CRA to Vite", column: "done" },
];

const COLUMNS: { id: KanbanColumn; label: string; badgeBg: string }[] = [
  { id: "todo", label: "Queue", badgeBg: "bg-surface-light dark:bg-surface-dark" },
  { id: "doing", label: "Build", badgeBg: "bg-accent-yellow text-ink-light" },
  { id: "done", label: "Shipped", badgeBg: "bg-accent-lime text-ink-light" },
];

function MiniKanban() {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);

  const cycleTaskColumn = (taskId: string) => {
    const order: KanbanColumn[] = ["todo", "doing", "done"];
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const nextIdx = (order.indexOf(task.column) + 1) % order.length;
        const nextCol = order[nextIdx] ?? "todo";
        return { ...task, column: nextCol };
      })
    );
  };

  return (
    <div className="wb-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-pill border-2 border-ink-light bg-accent-yellow px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink-light dark:border-ink-dark">
            {"// LayoutId + Keyboard"}
          </span>
          <span className="font-mono text-[11px] font-bold text-ink-mutedLight dark:text-ink-mutedDark">
            tap task to move
          </span>
        </div>

        <h3 className="font-display text-xl font-extrabold text-ink-light dark:text-ink-dark">
          Mini Sprint Board
        </h3>
        <p className="mt-1 text-sm text-ink-mutedLight dark:text-ink-mutedDark">
          Shared-element transitions across release stages.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.column === col.id);
            return (
              <div
                key={col.id}
                className="flex min-h-[150px] flex-col rounded-chunky border-2 border-ink-light bg-surface-mutedLight p-2 dark:border-ink-dark dark:bg-surface-mutedDark"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span
                    className={`rounded-md border border-ink-light px-1.5 py-0.5 font-mono text-[10px] font-bold dark:border-ink-dark ${col.badgeBg}`}
                  >
                    {col.label}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-ink-mutedLight dark:text-ink-mutedDark">
                    {colTasks.length}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  {colTasks.map((task) => (
                    <motion.button
                      key={task.id}
                      layoutId={task.id}
                      type="button"
                      onClick={() => cycleTaskColumn(task.id)}
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      className="flex items-start justify-between gap-1 rounded-lg border-2 border-ink-light bg-surface-light p-2 text-left font-mono text-[11px] font-bold leading-snug text-ink-light shadow-brutal-sm transition-colors hover:bg-accent-yellow/40 dark:border-ink-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:bg-accent-yellowBright dark:hover:text-ink-light"
                    >
                      <span>{task.title}</span>
                      {col.id === "done" ? (
                        <Check
                          className="mt-0.5 h-3 w-3 shrink-0 text-accent-cobalt dark:text-accent-limeBright"
                          aria-hidden="true"
                        />
                      ) : null}
                    </motion.button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between font-mono text-xs text-ink-mutedLight dark:text-ink-mutedDark">
        <span>{"// click any card to advance stage"}</span>
        <button
          type="button"
          onClick={() => setTasks(INITIAL_TASKS)}
          className="font-bold text-ink-light underline underline-offset-4 hover:text-accent-cobalt dark:text-ink-dark dark:hover:text-accent-limeBright"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Playground Section                                                         */
/* -------------------------------------------------------------------------- */
export function UiPlayground() {
  return (
    <section
      id="playground"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionHeader
        number="03"
        annotation="// live UI playground"
        title="Small components, sharp craft."
        subtitle="Interactive micro-widgets running live on the workbench—built to demonstrate state, gestures, and polish."
        accent="coral"
        align="left"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TactileSwitchboard />
        <DraggableCardStack />
        <SkeletonLoaderDemo />
        <MiniKanban />
      </div>
    </section>
  );
}
