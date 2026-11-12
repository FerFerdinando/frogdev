"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Palette } from "lucide-react";
import { THEMES, themeMeta } from "@/lib/themes";
import { useApp } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/cn";

export function ThemeMenu() {
  const [open, setOpen] = useState(false);
  const theme = useApp((s) => s.theme);
  const setTheme = useApp((s) => s.setTheme);
  const toast = useApp((s) => s.toast);
  const mounted = useMounted();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = themeMeta(theme);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex h-8 items-center gap-1.5 rounded-[2px] border border-line px-2 text-[12px] text-ink-dim transition-colors hover:bg-raised hover:text-ink"
      >
        <Palette className="size-3.5" strokeWidth={1.75} />
        <span className="hidden sm:inline">{mounted ? current.name : "Tema"}</span>
        <ChevronDown className="size-3 opacity-60" strokeWidth={2} />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-fade-up absolute right-0 top-full z-[9100] mt-1.5 w-[236px] overflow-hidden rounded-[4px] border border-line-strong bg-panel shadow-2xl"
        >
          <p className="border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            Tema ruang kerja
          </p>
          <ul className="p-1">
            {THEMES.map((item) => {
              const active = item.id === theme;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setTheme(item.id);
                      setOpen(false);
                      toast({
                        title: `Tema ${item.name} aktif`,
                        description:
                          item.mode === "light"
                            ? "Mode terang untuk kerja siang."
                            : "Warna lembut untuk sesi panjang.",
                        tone: "success",
                      });
                    }}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-[2px] px-2 py-1.5 text-left transition-colors",
                      active ? "bg-raised" : "hover:bg-raised/70",
                    )}
                  >
                    <span className="flex overflow-hidden rounded-[1px] border border-line-strong">
                      {item.swatch.map((color) => (
                        <span key={color} className="size-3" style={{ backgroundColor: color }} />
                      ))}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12.5px] text-ink">{item.name}</span>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                        {item.note}
                      </span>
                    </span>
                    {active && <Check className="size-3.5 text-accent" strokeWidth={2.5} />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
