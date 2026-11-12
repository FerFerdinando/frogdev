import { cn } from "@/lib/cn";

type MeterProps = {
  value: number;
  max: number;
  tone?: "accent" | "warn" | "danger";
  className?: string;
  segments?: boolean;
};

const tones = {
  accent: "bg-accent",
  warn: "bg-warn",
  danger: "bg-danger",
};

export function Meter({ value, max, tone = "accent", className, segments = true }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      className={cn("relative h-1.5 overflow-hidden rounded-[1px] bg-sunken", className)}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full transition-[width] duration-500", tones[tone])}
        style={{ width: `${pct}%` }}
      />
      {segments && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 11px, var(--bg-dim) 11px 12px)",
          }}
        />
      )}
    </div>
  );
}
