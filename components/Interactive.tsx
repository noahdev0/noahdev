"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const spring = { stiffness: 250, damping: 22, mass: 0.6 };

// Writes the pointer position to --x/--y so CSS can light up whatever sits under the cursor.
function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
}

/** Section whose background grid glows under the cursor (mouse only, see .spotlight in globals.css). */
export function Spotlight({ children, className, ...props }: React.ComponentProps<"section">) {
  return (
    <section {...props} onPointerMove={trackPointer} className={cn("group/spot relative", className)}>
      <div className="spotlight pointer-events-none absolute inset-0 -z-10" aria-hidden />
      {children}
    </section>
  );
}

/** Card that tilts toward the cursor and draws a glowing border where the cursor is. */
export function Tilt({ children, className, max = 4 }: { children: React.ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function move(e: React.PointerEvent<HTMLDivElement>) {
    trackPointer(e);
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
  }
  function leave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={leave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("group/tilt relative h-full rounded-2xl", className)}
    >
      {children}
      <div className="card-glow pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden />
    </motion.div>
  );
}

/** Pulls its child a few pixels toward the cursor. Renders at rest, so first paint is unchanged. */
export function Magnetic({ children, pull = 0.12 }: { children: React.ReactNode; pull?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  if (reduce) return <>{children}</>;

  return (
    <motion.div
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * pull);
        y.set((e.clientY - (r.top + r.height / 2)) * pull);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Thin bar along the bottom of the header that fills as the page scrolls. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-primary"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
      aria-hidden
    />
  );
}
