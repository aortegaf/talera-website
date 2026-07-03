import { Reveal } from "@/components/primitives";
import { Eyebrow } from "@/components/kit";
import { problem } from "@/lib/content";

export function Problem() {
  return (
    <section id="problem" className="relative border-y border-line bg-graphite-900/40 scroll-mt-16">
      <div className="shell py-20 md:py-28">
        <Reveal>
          <Eyebrow>The challenge</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-8 max-w-4xl text-balance font-display text-2xl font-normal leading-[1.28] tracking-tight text-fg sm:text-3xl md:text-[2.5rem]">
            {problem.headline}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 max-w-3xl space-y-4">
            {problem.body.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-fg-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
