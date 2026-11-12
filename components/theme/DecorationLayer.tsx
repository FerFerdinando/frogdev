"use client";

import { useApp } from "@/lib/store";

const FLIES = [
  { left: "12%", top: "58%", delay: "0s", duration: "11s" },
  { left: "22%", top: "72%", delay: "2.4s", duration: "9s" },
  { left: "31%", top: "44%", delay: "4.8s", duration: "13s" },
  { left: "44%", top: "76%", delay: "1.2s", duration: "10s" },
  { left: "53%", top: "36%", delay: "3.6s", duration: "12s" },
  { left: "62%", top: "66%", delay: "6s", duration: "9.5s" },
  { left: "71%", top: "48%", delay: "0.8s", duration: "14s" },
  { left: "79%", top: "80%", delay: "5.2s", duration: "10.5s" },
  { left: "88%", top: "52%", delay: "2s", duration: "12.5s" },
  { left: "94%", top: "70%", delay: "7.4s", duration: "9s" },
];

export function DecorationLayer({ className }: { className?: string }) {
  const decorations = useApp((s) => s.decorations);
  const intensity = decorations.intensity / 100;

  if (intensity <= 0) return null;

  return (
    <div
      aria-hidden
      className={className}
      style={{ opacity: 0.35 + intensity * 0.65 }}
    >
      {decorations.rain && (
        <div
          className="absolute inset-0 motion-safe:animate-[rain-fall_3.2s_linear_infinite]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(102deg, transparent 0 26px, color-mix(in oklab, var(--blue) 55%, transparent) 26px 27px)",
            backgroundSize: "100% 240px",
            opacity: 0.1,
          }}
        />
      )}

      {decorations.lily && (
        <>
          <svg
            className="absolute bottom-3 left-4 motion-safe:animate-[bob_12s_ease-in-out_infinite]"
            width="76"
            height="38"
            viewBox="0 0 76 38"
            fill="none"
          >
            <ellipse cx="38" cy="24" rx="34" ry="12" fill="var(--green)" fillOpacity="0.14" />
            <path d="M38 24 L52 32 L38 36Z" fill="var(--bg0)" />
            <ellipse cx="38" cy="24" rx="34" ry="12" stroke="var(--green)" strokeOpacity="0.22" />
          </svg>
          <svg
            className="absolute bottom-8 left-16 motion-safe:animate-[bob_16s_ease-in-out_infinite]"
            width="52"
            height="26"
            viewBox="0 0 76 38"
            fill="none"
            style={{ animationDelay: "1.4s" }}
          >
            <ellipse cx="38" cy="24" rx="32" ry="11" fill="var(--green)" fillOpacity="0.1" />
            <path d="M38 24 L50 31 L38 35Z" fill="var(--bg0)" />
            <ellipse cx="38" cy="24" rx="32" ry="11" stroke="var(--green)" strokeOpacity="0.16" />
          </svg>
        </>
      )}

      {decorations.fireflies &&
        FLIES.map((fly, index) => (
          <span
            key={index}
            className="absolute size-[2px] rounded-full bg-warn shadow-[0_0_7px_2px_color-mix(in_oklab,var(--yellow)_35%,transparent)] motion-safe:animate-[drift_var(--d)_ease-in-out_infinite]"
            style={
              {
                left: fly.left,
                top: fly.top,
                animationDelay: fly.delay,
                "--d": fly.duration,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
