import { advantages } from "@/lib/content";
import { Reveal } from "@/components/primitives";
import { SectionHeading } from "@/components/kit";

export function Advantage() {
  return (
    <section id="advantage" className="scroll-mt-16 border-t border-line bg-graphite-900/40">
      <div className="shell py-20 md:py-28">
        <SectionHeading
          index="05"
          eyebrow="Why Talera is different"
          title={<>Five reasons teams choose us over the rest</>}
        />

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={(i % 5) * 0.06}>
              <div className="group flex h-full flex-col bg-graphite-900 p-7 transition-colors hover:bg-graphite-850">
                <span className="font-display text-2xl font-medium text-amber">{a.metric}</span>
                <h3 className="mt-4 text-lg font-medium text-fg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
