import { Reveal } from "@/components/primitives";
import { Eyebrow } from "@/components/kit";
import { personas } from "@/lib/content";

export function WhoThisIsFor() {
  return (
    <section id="who-this-is-for" className="relative scroll-mt-16">
      <div className="shell py-20 md:py-28">
        <Reveal>
          <Eyebrow>Ideal for</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-8 max-w-3xl text-balance font-display text-2xl font-normal leading-[1.28] tracking-tight text-fg">
            Who this works best for
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((persona, index) => (
            <Reveal key={persona.title} delay={0.05 + index * 0.03}>
              <div className="group flex h-full flex-col bg-graphite-900 p-7 transition-colors hover:bg-graphite-850">
                <h3 className="text-sm font-medium text-fg">
                  {persona.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                  {persona.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
