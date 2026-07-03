"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { site, heroReadouts } from "@/lib/content";
import { Counter } from "@/components/primitives";
import { Button, StatusDot, CornerMarks } from "@/components/kit";
import { LocationsTicker } from "@/components/LocationsTicker";

const TRACE =
  "M0,72 L34,72 L44,40 L54,96 L64,58 L74,72 L120,72 L130,30 L140,72 L188,72 L198,52 L208,84 L218,72 L300,72";

function Sparkline() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 300 120" className="h-24 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="trace" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-phosphor)" stopOpacity="0.15" />
          <stop offset="70%" stopColor="var(--color-phosphor)" />
          <stop offset="100%" stopColor="var(--color-amber)" />
        </linearGradient>
      </defs>
      <line x1="0" y1="72" x2="300" y2="72" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="2 4" />
      <motion.path
        d={TRACE}
        fill="none"
        stroke="url(#trace)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {!reduce && (
        <circle r="2.5" fill="var(--color-amber)">
          <animateMotion dur="6s" repeatCount="indefinite" path={TRACE} />
        </circle>
      )}
    </svg>
  );
}

function TelemetryPanel() {
  return (
    <div className="relative border border-line bg-graphite-850/70 p-1 backdrop-blur-sm">
      <CornerMarks />
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="tag text-fg-dim">TEAM STATUS · LIVE</span>
        <StatusDot label="DEPLOYED" />
      </div>

      <div className="relative overflow-hidden px-4 pt-4 pb-2">
        <span className="tag block text-center text-fg-dim">Execution quality</span>
        <div className="pointer-events-none absolute inset-x-4 top-8 h-px bg-gradient-to-b from-amber/30 to-transparent animate-scan" />
        <div className="mt-3">
          <Sparkline />
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
        {heroReadouts.map((r, i) => (
          <div key={r.label} className="px-4 py-4">
            <div className="flex items-baseline gap-1">
              <span className={`font-display text-2xl font-medium md:text-3xl ${i === 0 ? "text-amber" : "text-fg"}`}>
                <Counter to={r.value} prefix={r.prefix} suffix={r.suffix} />
              </span>
            </div>
            <div className="mt-2 text-xs leading-snug text-fg-muted">{r.label}</div>
            <div className="tag mt-2 text-fg-dim">{r.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 blueprint opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] animate-glow rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--color-amber) 14%, transparent), transparent 70%)" }}
        aria-hidden
      />

      <div className="shell relative grid gap-14 pb-14 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-20">
        <div className="min-w-0">
          <div className="rise mb-6" style={{ animationDelay: "0ms" }}>
            <span className="tag inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 border border-line bg-graphite-850 px-3 py-1.5 text-fg-muted">
              <span className="h-1.5 w-1.5 shrink-0 bg-amber" />
              Operations-as-a-Service · LATAM center of excellence
            </span>
          </div>

          <h1
            className="rise text-balance text-4xl font-medium leading-[1.04] tracking-tight text-fg sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {site.headline.split(" for ")[0]} for{" "}
            <span className="relative whitespace-nowrap text-amber">
              the AI era
              <span className="absolute -bottom-1 left-0 h-px w-full bg-amber/50" />
            </span>
          </h1>

          <p
            className="rise mt-6 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {site.sub}
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Button href="#contact">
              Book a consultation
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
            <Button href="#results" variant="ghost">
              See verified results
            </Button>
          </div>

          <div
            className="rise mt-9 flex items-center gap-3 text-sm text-fg-dim"
            style={{ animationDelay: "320ms" }}
          >
            <span className="text-amber">▸</span>
            <span>Not a traditional BPO. Your AI-era growth partner.</span>
          </div>
        </div>

        <div className="rise-scale min-w-0" style={{ animationDelay: "200ms" }}>
          <TelemetryPanel />
        </div>
      </div>

      <LocationsTicker />
    </section>
  );
}
