"use client";

import { cn } from "@/lib/cn";

type ToggleProps = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  className?: string;
  disabled?: boolean;
};

export function Toggle({ checked, onChange, label, className, disabled }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-[18px] w-8 shrink-0 rounded-[2px] border transition-colors duration-150 disabled:opacity-45",
        checked
          ? "border-accent/40 bg-accent/85"
          : "border-line bg-raised hover:bg-hover",
        className,
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] size-3 rounded-[1px] transition-[left,background-color] duration-150",
          checked ? "left-[17px] bg-on-accent" : "left-[2px] bg-ink-muted",
        )}
      />
    </button>
  );
}
