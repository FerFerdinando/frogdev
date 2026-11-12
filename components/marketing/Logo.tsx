import Link from "next/link";
import { cn } from "@/lib/cn";
import { FrogMascot } from "@/components/mascot/FrogMascot";

export function Logo({
  href = "/",
  size = 22,
  showWordmark = true,
  className,
}: {
  href?: string;
  size?: number;
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Frogdev"
      className={cn("group inline-flex items-center gap-2 rounded-[2px]", className)}
    >
      <FrogMascot size={size} animated={false} />
      {showWordmark && (
        <span className="font-mono text-[15px] font-medium tracking-tight text-ink">
          frogdev
        </span>
      )}
    </Link>
  );
}

export function BetaPill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] border border-accent/35 bg-accent/10 px-1.5 py-[1px] font-mono text-[10px] uppercase tracking-[0.14em] text-accent",
        className,
      )}
    >
      beta
    </span>
  );
}
