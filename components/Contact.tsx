"use client";

import { useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";
import { site, locations } from "@/lib/content";
import { SectionHeading, CornerMarks, StatusDot } from "@/components/kit";
import { cn } from "@/lib/utils";

const AREAS = ["Finance", "Marketing", "Data & AI", "Engineering", "Customer Support"];
type State = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full border border-line bg-graphite-800 px-3.5 py-3 text-sm text-fg placeholder:text-fg-dim transition-colors focus:border-amber focus:outline-none";
const labelClass = "tag mb-2 block text-fg-dim";

export function Contact() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      ...Object.fromEntries(formData.entries()),
      functions: formData.getAll("functions"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Something went wrong. Please try again.");
      }
      setState("sent");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              index="06"
              eyebrow="Next step"
              title={<>Book a consultation</>}
              intro="Ready to scale without the cost? Let's talk about your needs. Schedule a 20-minute consultation with our team."
            />

            <div className="mt-10 space-y-5">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3 text-sm text-fg transition-colors hover:text-amber"
              >
                <Mail className="h-4 w-4 text-amber" />
                {site.email}
              </a>

              <div>
                <span className="tag text-fg-dim">Coordinates</span>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {locations.map((c) => (
                    <span key={c} className="flex items-center gap-2 text-sm text-fg-muted">
                      <span className="h-1 w-1 rotate-45 bg-amber/70" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <StatusDot label="Typically replies within one business day" className="pt-2" />
            </div>
          </div>

          <div className="relative min-w-0 border border-line bg-graphite-800/50 p-6 md:p-8">
            <CornerMarks />
            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <span className="tag text-fg-dim">CONSULTATION REQUEST</span>
              <span className="tag text-fg-dim">SECURE</span>
            </div>

            {state === "sent" ? (
              <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
                <span className="grid h-12 w-12 place-items-center border border-phosphor/50 text-phosphor">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-medium text-fg">Request received.</h3>
                <p className="mt-2 max-w-sm text-sm text-fg-muted">
                  Thanks, we&apos;ll be in touch shortly. For anything urgent, email{" "}
                  <a href={`mailto:${site.email}`} className="text-amber underline-offset-2 hover:underline">
                    {site.email}
                  </a>
                  .
                </p>
                <button
                  onClick={() => setState("idle")}
                  className="mt-6 text-sm text-fg-dim underline-offset-2 hover:text-fg hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>Your name</label>
                    <input id="fullName" name="fullName" required autoComplete="name" className={fieldClass} placeholder="First and last name" />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Work email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="name@company.com" />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Which functions interest you? <span className="text-fg-dim">(select all that apply)</span></label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {AREAS.map((a) => (
                      <label key={a} className="flex items-center gap-2.5 cursor-pointer group">
                        <input type="checkbox" name="functions" value={a} className="h-3.5 w-3.5 border border-line-bright bg-graphite-800 accent-amber" />
                        <span className="text-sm text-fg-muted group-hover:text-fg transition-colors">{a}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className={labelClass}>Company name</label>
                  <input id="company" name="company" required autoComplete="organization" className={fieldClass} placeholder="Your company" />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Tell us about your needs <span className="text-fg-dim">(optional)</span></label>
                  <textarea id="message" name="message" rows={4} className={cn(fieldClass, "resize-none")} placeholder="What function are you looking to strengthen? Any specific challenges?" />
                </div>

                {state === "error" && (
                  <p className="border border-amber/40 bg-amber/5 px-3 py-2 text-sm text-amber-bright" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="group inline-flex w-full items-center justify-center gap-2 bg-amber px-6 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {state === "sending" ? "Sending…" : "Request consultation"}
                  {state !== "sending" && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
