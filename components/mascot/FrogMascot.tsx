import { cn } from "@/lib/cn";

type Mood = "idle" | "happy" | "sleep";

type FrogMascotProps = {
  size?: number;
  mood?: Mood;
  className?: string;
  title?: string;
  animated?: boolean;
};

/**
 * Froggy. Built from the pixel frog in the brand sheet but redrawn as a soft
 * vector so it stays legible from 20px (favicon, wordmark) up to 96px.
 */
export function FrogMascot({
  size = 48,
  mood = "idle",
  className,
  title,
  animated = true,
}: FrogMascotProps) {
  const sleeping = mood === "sleep";
  const happy = mood === "happy";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn(
        animated && "motion-safe:animate-[frog-breathe_4.5s_ease-in-out_infinite]",
        className,
      )}
    >
      {/* eye bumps */}
      <circle cx="8.4" cy="6.6" r="3.4" fill="var(--green)" />
      <circle cx="15.6" cy="6.6" r="3.4" fill="var(--green)" />

      {/* head */}
      <path
        d="M3 10.4C3 8.5 4.6 7 6.5 7h11C19.4 7 21 8.5 21 10.4v5.2c0 1.9-1.6 3.4-3.5 3.4h-11C4.6 19 3 17.5 3 15.6z"
        fill="var(--green)"
      />

      {/* soft shading along the jaw */}
      <path
        d="M4 14.6c1.2 2.1 3.4 3.4 6 3.4h4c2.6 0 4.8-1.3 6-3.4"
        stroke="var(--bg-dim)"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />

      {/* cheeks */}
      <circle cx="7.6" cy="12.5" r="1.05" fill="var(--orange)" opacity="0.85" />
      <circle cx="16.4" cy="12.5" r="1.05" fill="var(--orange)" opacity="0.85" />

      {/* eyes */}
      <g
        style={{ transformBox: "fill-box", transformOrigin: "top" }}
        className={cn(
          animated && !sleeping && "motion-safe:animate-[frog-blink_6.5s_ease-in-out_infinite]",
        )}
      >
        <circle cx="8.4" cy="6.9" r="2.1" fill="var(--fg)" opacity="0.96" />
        <circle cx="15.6" cy="6.9" r="2.1" fill="var(--fg)" opacity="0.96" />

        {sleeping ? (
          <>
            <path
              d="M6.7 7.3c.5.7 1.1 1 1.7 1s1.2-.3 1.7-1"
              stroke="var(--bg-dim)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M13.9 7.3c.5.7 1.1 1 1.7 1s1.2-.3 1.7-1"
              stroke="var(--bg-dim)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="8.55" cy="7.1" r="1.15" fill="var(--bg-dim)" />
            <circle cx="15.45" cy="7.1" r="1.15" fill="var(--bg-dim)" />
            <circle cx="8.1" cy="6.6" r="0.36" fill="var(--bg0)" />
            <circle cx="15" cy="6.6" r="0.36" fill="var(--bg0)" />
          </>
        )}
      </g>

      {/* mouth */}
      <path
        d={
          happy
            ? "M8.4 13.9c1 1.5 2.5 2.2 3.6 2.2s2.6-.7 3.6-2.2"
            : "M8.8 14.3c.9 1.1 2.2 1.6 3.2 1.6s2.3-.5 3.2-1.6"
        }
        stroke="var(--bg-dim)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}
