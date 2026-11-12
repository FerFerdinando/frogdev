"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type IconButtonProps = ComponentProps<"button"> & {
  label: string;
  active?: boolean;
  size?: "sm" | "md";
};

export function IconButton({
  label,
  active,
  size = "md",
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "inline-grid place-items-center rounded-[2px] transition-colors duration-150",
        size === "md" ? "size-8" : "size-7",
        active
          ? "bg-accent/12 text-accent"
          : "text-ink-muted hover:bg-raised hover:text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
