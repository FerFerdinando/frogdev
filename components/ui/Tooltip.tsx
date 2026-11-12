import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TooltipProps = {
  label: string;
  side?: "top" | "bottom" | "right";
  children: ReactNode;
  className?: string;
};

const positions = {
  top: "bottom-full left-1/2 mb-1.5 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-1.5 -translate-x-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

/** CSS-only tooltip — no portal, no JS. */
export function Tooltip({ label, side = "bottom", children, className }: TooltipProps) {
  return (
    <span className={cn("group/tt relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-[9400] hidden whitespace-nowrap rounded-[2px] border border-line-strong bg-sunken px-2 py-1 font-mono text-[11px] text-ink-dim opacity-0 shadow-lg transition-opacity duration-150 group-hover/tt:block group-hover/tt:opacity-100",
          positions[side],
        )}
      >
        {label}
      </span>
    </span>
  );
}
