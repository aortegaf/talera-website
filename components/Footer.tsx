import { site, nav, locations } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-graphite-900/60">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-6 w-6 text-amber" />
              <span className="font-mono text-sm font-semibold tracking-[0.25em] text-fg">
                TALERA
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {site.tagline} Operations-as-a-Service: U.S.-led strategy, LATAM-delivered
              execution.
            </p>
          </div>

          <div>
            <span className="tag text-fg-dim">Sections</span>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="tag text-fg-dim">Coordinates</span>
            <ul className="mt-4 space-y-2.5">
              {locations.map((c) => (
                <li key={c} className="text-sm text-fg-muted">{c}</li>
              ))}
            </ul>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block text-sm text-amber transition-colors hover:text-amber-bright"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <span className="tag text-fg-dim">© {year} Talera · All rights reserved</span>
          <span className="tag text-fg-dim">Not a traditional BPO · Your AI-era growth partner</span>
        </div>
      </div>
    </footer>
  );
}
