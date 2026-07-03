"use client";

import { useState } from "react";
import { ArrowDownToLine, ChevronDown } from "lucide-react";
import { featuredCases, libraryCases, type CaseStudy } from "@/lib/content";
import { Reveal, Meter } from "@/components/primitives";
import { SectionHeading, CornerMarks } from "@/components/kit";
import { cn } from "@/lib/utils";

function CaseCard({ c }: { c: CaseStudy }) {
  return (
    <article className="group relative flex flex-col border border-line bg-graphite-850/50 p-6 transition-colors hover:border-line-bright md:p-8">
      <CornerMarks className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center gap-3">
        <span className="tag border border-amber/40 px-2 py-1 text-amber">{c.badge}</span>
        <span className="tag text-fg-dim">{c.domain}</span>
      </div>

      <h3 className="mt-5 text-xl font-medium leading-snug text-fg md:text-2xl">{c.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{c.challenge}</p>

      <div className="mt-7 border-t border-line pt-6">
        <div className="font-display text-4xl font-medium tracking-tight text-amber md:text-5xl">
          {c.primary.value}
        </div>
        <div className="mt-2 text-sm text-fg-muted">{c.primary.label}</div>
      </div>

      <div className="mt-6 space-y-3">
        {c.bars.map((b) => (
          <Meter key={b.label} label={b.label} fill={b.fill} />
        ))}
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
        {c.secondary.slice(0, 3).map((m) => (
          <div key={m.label}>
            <dt className="font-mono text-sm text-phosphor">{m.value}</dt>
            <dd className="mt-1 text-xs leading-snug text-fg-dim">{m.label}</dd>
          </div>
        ))}
      </dl>

      <a
        href={`/case-studies/${c.slug}.pdf`}
        download
        className="mt-7 inline-flex items-center gap-2 self-start border-b border-transparent pb-0.5 text-sm font-medium text-fg transition-colors hover:border-amber hover:text-amber"
      >
        <ArrowDownToLine className="h-4 w-4" />
        Download full case study
      </a>
    </article>
  );
}

export function Results() {
  const [showLibrary, setShowLibrary] = useState(false);

  return (
    <section id="results" className="scroll-mt-16">
      <div className="shell py-20 md:py-28">
        <SectionHeading
          index="04"
          eyebrow="Proof it works"
          title={<>See what our clients have achieved</>}
          intro="From data infrastructure to financial modeling to marketing transformation. Here's what institutional-quality execution looks like."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {featuredCases.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 0.08}>
              <CaseCard c={c} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <button
            onClick={() => setShowLibrary(!showLibrary)}
            className="mt-12 flex items-center gap-2 border-b border-amber pb-2 font-mono text-sm font-medium text-amber transition-colors hover:text-amber-bright"
          >
            {showLibrary ? "Hide" : "Show"} all {libraryCases.length} case studies
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-200", showLibrary && "rotate-180")}
            />
          </button>
        </Reveal>

        {showLibrary && (
          <Reveal delay={0.05}>
            <div className="mt-8 border border-line bg-graphite-900/50">
              <div className="border-b border-line px-5 py-4">
                <span className="tag text-fg-muted">Complete case study library</span>
              </div>
              <ul>
                {libraryCases.map((c) => (
                  <li key={c.slug}>
                    <a
                      href={`/case-studies/${c.slug}.pdf`}
                      download
                      className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line/70 px-5 py-4 transition-colors last:border-b-0 hover:bg-graphite-850/60 sm:grid-cols-[8rem_1fr_auto]"
                    >
                      <span className="hidden font-mono text-xs text-amber sm:block">{c.badge}</span>
                      <span className="text-sm text-fg">{c.title}</span>
                      <ArrowDownToLine className="h-4 w-4 text-fg-dim transition-colors group-hover:text-amber" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
