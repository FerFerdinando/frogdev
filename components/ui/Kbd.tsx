import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[2px] border border-line bg-raised px-1 font-mono text-[10px] leading-none text-ink-dim",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
