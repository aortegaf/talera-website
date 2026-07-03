import { process } from "@/lib/content";
import { Reveal } from "@/components/primitives";
import { SectionHeading } from "@/components/kit";

export function HowItWorks() {
  return (
    <section id="process" className="scroll-mt-16">
      <div className="shell py-20 md:py-28">
        <SectionHeading
          index="02"
          eyebrow="How it works"
          title={<>Get started in three simple steps</>}
          intro="From your first conversation to a fully deployed team, faster than traditional hiring with zero ramp."
        />

        <ol className="mt-14 border-t border-line">
          {process.map((step, i) => (
            <Reveal as="li" key={step.id} delay={i * 0.05}>
              <div className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-line py-7 transition-colors hover:bg-graphite-900/40 md:grid-cols-[6rem_1fr_2fr] md:gap-x-10 md:px-4">
                <span className="font-mono text-sm text-amber">{step.id}</span>
                <h3 className="text-xl font-medium text-fg md:text-2xl">{step.title}</h3>
                <p className="col-span-2 max-w-2xl text-sm leading-relaxed text-fg-muted md:col-span-1 md:text-base">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
