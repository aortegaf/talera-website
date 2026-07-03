"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading, CornerMarks } from "@/components/kit";
import { cn } from "@/lib/utils";

export function Coverage() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const svc = services[active];

  return (
    <section id="coverage" className="scroll-mt-16 border-t border-line bg-graphite-900/40">
      <div className="shell py-20 md:py-28">
        <SectionHeading
          index="03"
          eyebrow="What we offer"
          title={<>Choose the teams you need</>}
          intro="Pick one function or build your full operations team. Finance, marketing, data, engineering or customer support. You decide."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
          <div
            role="tablist"
            aria-label="Operating functions"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {services.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.code}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative flex min-w-[13rem] items-center gap-4 border px-4 py-4 text-left transition-colors lg:min-w-0",
                    on
                      ? "border-amber/60 bg-graphite-850"
                      : "border-line bg-transparent hover:border-line-bright hover:bg-graphite-850/50"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-xs tracking-widest transition-colors",
                      on ? "text-amber" : "text-fg-dim group-hover:text-fg-muted"
                    )}
                  >
                    {s.code}
                  </span>
                  <span className={cn("text-sm font-medium", on ? "text-fg" : "text-fg-muted")}>
                    {s.title}
                  </span>
                  {on && (
                    <motion.span
                      layoutId={reduce ? undefined : "svc-marker"}
                      className="ml-auto h-1.5 w-1.5 shrink-0 bg-amber"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[22rem] min-w-0 border border-line bg-graphite-850/50 p-6 md:p-9">
            <CornerMarks />
            <AnimatePresence mode="wait">
              <motion.div
                key={svc.code}
                initial={reduce ? undefined : { opacity: 0, y: 12 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3">
                  <span className="tag text-fg-dim">FUNCTION</span>
                  <span className="font-mono text-xs text-amber">{svc.code}</span>
                </div>
                <h3 className="mt-4 text-2xl font-medium text-fg md:text-3xl">{svc.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-fg-muted">
                  {svc.summary}
                </p>
                <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {svc.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-fg">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-phosphor" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
