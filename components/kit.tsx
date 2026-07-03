import { cn } from "@/lib/utils";

export function CornerMarks({ className }: { className?: string }) {
  const arm = "absolute h-2 w-2 border-line-bright";
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <span className={cn(arm, "left-0 top-0 border-l border-t")} />
      <span className={cn(arm, "right-0 top-0 border-r border-t")} />
      <span className={cn(arm, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(arm, "bottom-0 right-0 border-b border-r")} />
    </div>
  );
}

export function StatusDot({ label, className }: { label?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-phosphor animate-blink" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-phosphor" />
      </span>
      {label && <span className="tag text-phosphor">{label}</span>}
    </span>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("tag inline-flex items-center gap-2 text-amber", className)}>
      <span className="h-px w-6 bg-amber" />
      {children}
    </span>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="mb-5 flex items-baseline gap-4">
        <span className="tag text-fg-dim">{index}</span>
        <span className="h-px flex-1 bg-line" />
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="max-w-3xl text-balance text-3xl font-medium leading-[1.1] text-fg sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const base =
    "group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-tight transition-all duration-200";
  const styles =
    variant === "primary"
      ? "bg-amber text-ink hover:bg-amber-bright shadow-[0_0_0_1px_var(--color-amber)] hover:shadow-[0_8px_30px_-6px_color-mix(in_oklab,var(--color-amber)_55%,transparent)]"
      : "border border-line-bright text-fg hover:border-fg-muted hover:bg-graphite-800";
  return (
    <a href={href} className={cn(base, styles, className)} {...rest}>
      {children}
    </a>
  );
}
