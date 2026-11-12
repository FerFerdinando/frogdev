"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronUp, Info, ShieldAlert, Terminal as TerminalIcon, TriangleAlert, X } from "lucide-react";
import { useWorkspace } from "@/lib/workspace-store";
import { PROBLEMS } from "@/lib/mock-problems";
import { cn } from "@/lib/cn";

type Line = { tone: "cmd" | "out" | "dim" | "ok" | "err"; text: string };

const initialLines: Line[] = [
  { tone: "dim", text: "Pond v0.9.4 — terminal proyek, berjalan di browser." },
  { tone: "dim", text: "Ketik `help` untuk daftar perintah." },
  { tone: "cmd", text: "npm run dev" },
  { tone: "out", text: "" },
  { tone: "ok", text: "  VITE v7.2.0  ready in 412 ms" },
  { tone: "out", text: "" },
  { tone: "ok", text: "  ➜  Local:   http://localhost:5173/" },
  { tone: "dim", text: "  ➜  Network: gunakan --host untuk membuka ke jaringan" },
  { tone: "out", text: "" },
];

const toneClass: Record<Line["tone"], string> = {
  cmd: "text-ink",
  out: "text-ink-dim",
  dim: "text-ink-faint",
  ok: "text-accent",
  err: "text-danger",
};

function Pond() {
  const [lines, setLines] = useState<Line[]>(initialLines);
  const [value, setValue] = useState("");
  const files = useWorkspace((s) => s.contents);
  const projectName = useWorkspace((s) => s.projectName);
  const prompt = `~/${projectName}`;

  const run = () => {
    const cmd = value.trim();
    if (!cmd) return;
    setValue("");

    const push = (next: Line[]) => setLines((prev) => [...prev, { tone: "cmd" as const, text: cmd }, ...next, { tone: "out" as const, text: "" }]);

    if (cmd === "clear") {
      setLines([]);
      return;
    }
    if (cmd === "help") {
      push([
        { tone: "out", text: "  ls              daftar berkas" },
        { tone: "out", text: "  npm run dev     jalankan dev server" },
        { tone: "out", text: "  git status      status repositori" },
        { tone: "out", text: "  clear           bersihkan layar" },
      ]);
      return;
    }
    if (cmd === "ls") {
      push(
        Object.keys(files).map((path) => ({ tone: "out" as const, text: `  ${path}` })),
      );
      return;
    }
    if (cmd.startsWith("npm run")) {
      push([
        { tone: "out", text: "  > vite" },
        { tone: "ok", text: "  VITE v7.2.0  ready in 388 ms" },
        { tone: "dim", text: "  ➜  Local:   http://localhost:5173/" },
      ]);
      return;
    }
    if (cmd === "git status") {
      push([
        { tone: "out", text: "  On branch main" },
        { tone: "out", text: "  Changes not staged for commit:" },
        { tone: "dim", text: "    modified:   src/App.tsx" },
        { tone: "dim", text: "    modified:   src/components/Hero.tsx" },
      ]);
      return;
    }
    push([{ tone: "err", text: `  pond: command not found: ${cmd}` }]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") run();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-2 font-mono text-[11.5px] leading-5">
      {lines.map((line, index) => (
        <p key={index} className={cn("whitespace-pre-wrap", toneClass[line.tone])}>
          {line.tone === "cmd" ? (
            <>
              <span className="text-accent-soft">{prompt}</span>
              <span className="text-ink-faint"> $ </span>
              {line.text}
            </>
          ) : (
            line.text || "\u00A0"
          )}
        </p>
      ))}

      <div className="mt-1 flex items-center gap-1.5">
        <span className="text-accent-soft">{prompt}</span>
        <span className="text-ink-faint">$</span>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Perintah terminal"
          spellCheck={false}
          className="w-full bg-transparent text-[11.5px] text-ink outline-none"
          placeholder="ls"
        />
      </div>
    </div>
  );
}

function Problems() {
  const openFile = useWorkspace((s) => s.openFile);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto py-1">
      {PROBLEMS.map((problem) => {
        const Icon =
          problem.severity === "info" ? Info : problem.severity === "error" ? ShieldAlert : TriangleAlert;
        return (
          <button
            key={problem.rule}
            type="button"
            onClick={() => openFile(problem.file)}
            className="flex w-full items-start gap-2 px-3 py-1.5 text-left transition-colors hover:bg-raised/60"
          >
            <Icon
              className={cn(
                "mt-[3px] size-3.5 shrink-0",
                problem.severity === "info" ? "text-info" : "text-warn",
              )}
              strokeWidth={2}
            />
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[10.5px] text-ink-muted">
                {problem.file}:{problem.line}:{problem.column}
                <span className="ml-2 text-ink-faint">{problem.rule}</span>
              </span>
              <span className="block text-[11.5px] leading-4 text-ink-dim">{problem.message}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ConsoleView() {
  const rows = [
    { time: "10:24:02", tone: "dim" as const, text: "[vite] connecting…" },
    { time: "10:24:02", tone: "ok" as const, text: "[vite] connected." },
    { time: "10:24:31", tone: "dim" as const, text: "[hmr] update src/components/Hero.tsx" },
    { time: "10:25:09", tone: "out" as const, text: "Maskot dimuat: frog.svg (2.1 kB)" },
    { time: "10:25:09", tone: "out" as const, text: "Tema: everforest-dark · dekorasi: 3 aktif" },
  ];

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 font-mono text-[11px] leading-5">
      {rows.map((row, index) => (
        <p key={index} className="flex gap-2">
          <span className="text-ink-faint">{row.time}</span>
          <span
            className={
              row.tone === "ok" ? "text-accent" : row.tone === "dim" ? "text-ink-faint" : "text-ink-dim"
            }
          >
            {row.text}
          </span>
        </p>
      ))}
    </div>
  );
}

const tabs = [
  { id: "pond" as const, label: "Pond", icon: TerminalIcon },
  { id: "problems" as const, label: "Problems", icon: TriangleAlert, count: PROBLEMS.length },
  { id: "console" as const, label: "Console", icon: Info },
];

export function BottomPanel() {
  const panel = useWorkspace((s) => s.panel);
  const setPanel = useWorkspace((s) => s.setPanel);
  const panelOpen = useWorkspace((s) => s.panelOpen);
  const togglePanel = useWorkspace((s) => s.togglePanel);

  if (!panelOpen) {
    return (
      <div className="flex h-7 shrink-0 items-center gap-3 border-t border-line bg-panel px-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPanel(tab.id)}
              className="flex items-center gap-1.5 font-mono text-[10.5px] text-ink-faint transition-colors hover:text-ink"
            >
              <Icon className="size-3" strokeWidth={2} />
              {tab.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={togglePanel}
          aria-label="Buka panel"
          className="ml-auto grid size-5 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
        >
          <ChevronUp className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-[178px] shrink-0 flex-col border-t border-line bg-panel">
      <div className="flex h-7 shrink-0 items-center gap-0.5 border-b border-line px-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = panel === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPanel(tab.id)}
              className={cn(
                "flex h-full items-center gap-1.5 border-b-2 px-2 font-mono text-[10.5px] transition-colors",
                active
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-faint hover:text-ink-dim",
              )}
            >
              <Icon className="size-3" strokeWidth={2} />
              {tab.label}
              {tab.count ? (
                <span className="rounded-[2px] bg-warn/15 px-1 text-[9px] text-warn">{tab.count}</span>
              ) : null}
            </button>
          );
        })}

        <button
          type="button"
          onClick={togglePanel}
          aria-label="Tutup panel"
          className="ml-auto grid size-5 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
        >
          <X className="size-3.5" strokeWidth={2} />
        </button>
      </div>

      {panel === "pond" && <Pond />}
      {panel === "problems" && <Problems />}
      {panel === "console" && <ConsoleView />}
    </div>
  );
}
