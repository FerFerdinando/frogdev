"use client";

import { useEffect, useRef, useState } from "react";
import { GitBranch, Pause, Play, TriangleAlert, Volume2, VolumeX, RadioTower } from "lucide-react";
import { useWorkspace } from "@/lib/workspace-store";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/lib/mock-problems";
import { cn } from "@/lib/cn";

function Pomodoro() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"focus" | "break">("focus");
  const secondsRef = useRef(seconds);
  const phaseRef = useRef(phase);
  const toast = useApp((s) => s.toast);

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      const next = secondsRef.current - 1;

      if (next > 0) {
        secondsRef.current = next;
        setSeconds(next);
        return;
      }

      const nextPhase = phaseRef.current === "focus" ? "break" : "focus";
      const nextSeconds = nextPhase === "focus" ? 25 * 60 : 5 * 60;

      phaseRef.current = nextPhase;
      secondsRef.current = nextSeconds;
      setPhase(nextPhase);
      setSeconds(nextSeconds);
      setRunning(false);

      toast({
        title: nextPhase === "break" ? "Sesi fokus selesai" : "Jeda selesai",
        description:
          nextPhase === "break"
            ? "Berdiri, lihat jauh, minum air. Lima menit."
            : "Kembali pelan-pelan. Sesi berikutnya 25 menit.",
        tone: nextPhase === "break" ? "success" : "default",
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running, toast]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={() => setRunning((v) => !v)}
      aria-label={running ? "Jeda pomodoro" : "Mulai pomodoro"}
      className={cn(
        "flex items-center gap-1.5 rounded-[2px] px-1.5 py-0.5 transition-colors hover:bg-raised",
        running ? "text-accent" : "text-ink-muted",
      )}
    >
      {running ? (
        <Pause className="size-3" strokeWidth={2} />
      ) : (
        <Play className="size-3 translate-x-[0.5px]" strokeWidth={2} />
      )}
      <span className="tabular-nums">
        {mm}:{ss}
      </span>
      <span className="hidden text-[9px] uppercase tracking-wider text-ink-faint sm:inline">
        {phase === "focus" ? "fokus" : "jeda"}
      </span>
    </button>
  );
}

function MiniRadio() {
  const audio = useApp((s) => s.audio);
  const setAudio = useApp((s) => s.setAudio);

  return (
    <button
      type="button"
      onClick={() => {
        if (!audio.started) setAudio({ started: true, playing: true });
        else setAudio({ playing: !audio.playing });
      }}
      aria-label={audio.playing ? "Jeda Frog-Fi" : "Putar Frog-Fi"}
      className={cn(
        "flex max-w-[180px] items-center gap-1.5 rounded-[2px] px-1.5 py-0.5 transition-colors hover:bg-raised",
        audio.playing ? "text-accent" : "text-ink-muted",
      )}
    >
      {audio.playing ? (
        <Volume2 className="size-3" strokeWidth={2} />
      ) : (
        <VolumeX className="size-3" strokeWidth={2} />
      )}
      <span className="truncate">
        {audio.playing ? "Lofi beat for coding" : "Frog-Fi"}
      </span>
    </button>
  );
}

export function StatusBar() {
  const cursor = useWorkspace((s) => s.cursor);
  const setPanel = useWorkspace((s) => s.setPanel);
  const toast = useApp((s) => s.toast);

  return (
    <footer className="flex h-6 shrink-0 items-center gap-1 border-t border-line bg-sunken px-2 font-mono text-[10px] text-ink-faint">
      <button
        type="button"
        onClick={() =>
          toast({
            title: "Branch main",
            description: "Bersih, tidak ada perubahan yang belum di-commit.",
            tone: "default",
          })
        }
        className="flex items-center gap-1 rounded-[1px] px-1 py-0.5 hover:bg-raised hover:text-ink-dim"
      >
        <GitBranch className="size-3" strokeWidth={2} />
        main
      </button>
      <span className="px-1">↑0 ↓0</span>

      <button
        type="button"
        onClick={() => setPanel("problems")}
        className="flex items-center gap-1 rounded-[1px] px-1 py-0.5 text-warn hover:bg-raised"
      >
        <TriangleAlert className="size-3" strokeWidth={2} />
        {PROBLEMS.length}
      </button>

      <div className="ml-auto flex items-center gap-1">
        <Pomodoro />

        <span className="mx-0.5 h-3 w-px bg-line" />

        <MiniRadio />

        <span className="mx-0.5 hidden h-3 w-px bg-line sm:block" />

        <span className="hidden sm:inline">
          Ln {cursor.line}, Col {cursor.col}
        </span>
        <span className="hidden md:inline">Spaces: 2</span>
        <span className="hidden md:inline">UTF-8</span>
        <span className="hidden items-center gap-1 md:flex">
          <RadioTower className="size-3" strokeWidth={2} />
          dev
        </span>
        <span className="pl-1">v0.9.4</span>
        <span className="size-1.5 rounded-full bg-accent" aria-label="Semua sistem normal" />
      </div>
    </footer>
  );
}
