"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft } from "lucide-react";
import { THEMES } from "@/lib/themes";
import { useApp } from "@/lib/store";
import { useWorkspace } from "@/lib/workspace-store";
import { cn } from "@/lib/cn";

type Action = {
  id: string;
  label: string;
  group: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
  onOpenSettings,
}: {
  open: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const setSidebar = useWorkspace((s) => s.setSidebar);
  const setPanel = useWorkspace((s) => s.setPanel);
  const setTheme = useApp((s) => s.setTheme);
  const audio = useApp((s) => s.audio);
  const setAudio = useApp((s) => s.setAudio);
  const toast = useApp((s) => s.toast);

  const actions = useMemo<Action[]>(
    () => [
      {
        id: "projects",
        label: "Kembali ke daftar proyek",
        group: "Navigasi",
        hint: "dashboard",
        run: () => router.push("/work"),
      },
      { id: "explorer", label: "Buka Explorer", group: "Panel", run: () => setSidebar("explorer") },
      { id: "search", label: "Cari di proyek", group: "Panel", run: () => setSidebar("search") },
      { id: "frogstare", label: "Lihat temuan Frogstare", group: "Panel", run: () => setSidebar("frogstare") },
      { id: "theme-panel", label: "Tema & dekorasi", group: "Panel", run: () => setSidebar("theme") },
      { id: "pond", label: "Buka panel Pond", group: "Panel", run: () => setPanel("pond") },
      ...THEMES.map((theme) => ({
        id: `theme-${theme.id}`,
        label: `Tema: ${theme.name}`,
        group: "Tema",
        run: () => setTheme(theme.id),
      })),
      {
        id: "audio",
        label: audio.playing ? "Jeda Frog-Fi" : "Putar Frog-Fi",
        group: "Audio",
        run: () => {
          if (!audio.started) setAudio({ started: true, playing: true });
          else setAudio({ playing: !audio.playing });
        },
      },
      { id: "settings", label: "Buka pengaturan", group: "Aplikasi", hint: "⌘,", run: onOpenSettings },
      {
        id: "about",
        label: "Tentang Frogdev",
        group: "Aplikasi",
        run: () =>
          toast({
            title: "Frogdev 0.9.4",
            description: "Web IDE yang membuat ngoding terasa lebih tenang.",
            tone: "default",
          }),
      },
    ],
    [audio.playing, audio.started, onOpenSettings, router, setAudio, setPanel, setSidebar, setTheme, toast],
  );

  const filtered = actions.filter((action) =>
    `${action.group} ${action.label}`.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setIndex((value) => Math.min(value + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setIndex((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter") {
        event.preventDefault();
        const action = filtered[index];
        if (action) {
          action.run();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, index, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9250] flex items-start justify-center p-4 pt-[14vh]">
      <div className="absolute inset-0 bg-sunken/70 backdrop-blur-[2px]" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-label="Command palette"
        className="animate-fade-up relative w-full max-w-[520px] overflow-hidden rounded-[4px] border border-line-strong bg-panel shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            perintah
          </span>
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            placeholder="Ketik untuk mencari…"
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-faint"
          />
          <span className="rounded-[2px] border border-line px-1 font-mono text-[9.5px] text-ink-faint">
            esc
          </span>
        </div>

        <ul className="max-h-[320px] overflow-y-auto p-1">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center font-mono text-[11px] text-ink-faint">
              tidak ada hasil untuk “{query}”
            </li>
          )}
          {filtered.map((action, position) => (
            <li key={action.id}>
              <button
                type="button"
                onMouseEnter={() => setIndex(position)}
                onClick={() => {
                  action.run();
                  onClose();
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded-[2px] px-2 py-1.5 text-left transition-colors",
                  position === index ? "bg-raised" : "hover:bg-raised/60",
                )}
              >
                <span className="w-16 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-faint">
                  {action.group}
                </span>
                <span className="min-w-0 flex-1 truncate text-[12.5px] text-ink-dim">
                  {action.label}
                </span>
                {action.hint && (
                  <span className="font-mono text-[10px] text-ink-faint">{action.hint}</span>
                )}
                {position === index ? (
                  <CornerDownLeft className="size-3 text-ink-faint" strokeWidth={2} />
                ) : (
                  <ArrowRight className="size-3 text-transparent" strokeWidth={2} />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
