import { locations } from "@/lib/content";

export function LocationsTicker() {
  const row = [...locations, ...locations];
  return (
    <div className="relative flex overflow-hidden border-y border-line bg-graphite-900/60 py-3">
      <div className="animate-ticker flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
        {row.map((city, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="tag text-fg-muted">{city}</span>
            <span className="h-1 w-1 rotate-45 bg-amber/70" aria-hidden />
          </span>
        ))}
      </div>
      <div className="animate-ticker flex shrink-0 items-center gap-8 whitespace-nowrap pr-8" aria-hidden>
        {row.map((city, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="tag text-fg-muted">{city}</span>
            <span className="h-1 w-1 rotate-45 bg-amber/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
