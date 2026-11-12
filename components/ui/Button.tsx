import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[2px] font-medium transition-[background-color,color,filter] duration-150 disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-108 active:brightness-95",
  secondary: "border border-line-strong bg-panel text-ink hover:bg-raised",
  ghost: "text-ink-dim hover:bg-raised hover:text-ink",
  danger: "bg-danger text-on-accent hover:brightness-108",
};

const sizes: Record<Size, string> = {
  sm: "h-7 px-2.5 text-[12px]",
  md: "h-8 px-3 text-[13px]",
  lg: "h-10 px-4 text-[14px]",
};

type Common = { variant?: Variant; size?: Size; className?: string };

export function buttonClass({ variant = "secondary", size = "md", className }: Common) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = Common & ComponentProps<"button">;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={buttonClass({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = Common & ComponentProps<typeof Link>;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />;
}
