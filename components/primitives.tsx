"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Reveal-on-scroll, but never leave content hidden. Content shows when it
 * scrolls into view; if the IntersectionObserver never fires (reduced motion,
 * unusual browsers, prerender snapshots), a short fallback reveals it anyway.
 */
function useRevealed(ref: React.RefObject<Element | null>, reduce: boolean) {
  const inView = useInView(ref, { once: true, margin: "-8% 0px -8% 0px" });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setFallback(true), 1400);
    return () => clearTimeout(t);
  }, [reduce]);
  return reduce || inView || fallback;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const show = useRevealed(ref, reduce);
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : y }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function Counter({
  to,
  prefix = "",
  suffix = "",
  className,
  duration = 1400,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion() ?? false;
  const show = useRevealed(ref, reduce);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!show || reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show, to, duration, reduce]);

  const display = reduce ? to : value;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function Meter({
  fill,
  label,
  className,
}: {
  fill: number;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const show = useRevealed(ref, reduce);

  return (
    <div ref={ref} className={cn("w-full", className)}>
      {label && (
        <div className="mb-1 flex items-center justify-between">
          <span className="tag text-fg-dim">{label}</span>
          <span className="tag text-fg-muted">{fill}%</span>
        </div>
      )}
      <div className="h-[3px] w-full bg-graphite-700">
        <motion.div
          className="h-full bg-amber"
          initial={{ width: 0 }}
          animate={{ width: show ? `${fill}%` : 0 }}
          transition={reduce ? { duration: 0 } : { duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ boxShadow: "0 0 12px color-mix(in oklab, var(--color-amber) 60%, transparent)" }}
        />
      </div>
    </div>
  );
}
