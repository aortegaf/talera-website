import { Reveal } from "@/components/primitives";
import { SectionHeading } from "@/components/kit";

export function Positioning() {
  return (
    <section id="positioning" className="relative border-y border-line bg-graphite-900/40 scroll-mt-16">
      <div className="shell py-20 md:py-28">
        <SectionHeading
          index="01"
          eyebrow="Why teams choose talera"
          title={
            <>
              You need <span className="text-amber">execution that actually works</span>
            </>
          }
          intro="Talera runs critical functions as a real team, not a task mill. Finance reports ship on time. Marketing campaigns launch. Data stays clean. All with institutional-level quality, U.S. oversight and 30–50% cost savings."
        />

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="font-mono text-sm tracking-[0.2em] text-fg-dim">
              SCALE&nbsp;SMARTER
            </span>
            <span className="h-4 w-px bg-line" />
            <span className="font-mono text-sm tracking-[0.2em] text-fg-dim">
              OPERATE&nbsp;STRONGER
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
