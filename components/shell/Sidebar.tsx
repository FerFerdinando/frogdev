"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileJson2,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Search,
  ShieldAlert,
  Sparkles,
  TriangleAlert,
  Info,
  Settings2,
  Check,
} from "lucide-react";
import { useWorkspace, type SidebarView } from "@/lib/workspace-store";
import type { FileNode } from "@/lib/mock-files";
import { PROBLEMS } from "@/lib/mock-problems";
import { THEMES, themeMeta } from "@/lib/themes";
import { useApp, type DecorationId } from "@/lib/store";
import { FrogFiCard } from "@/components/frogfi/FrogFiCard";
import { Toggle } from "@/components/ui/Toggle";
import { cn } from "@/lib/cn";

const titles: Record<SidebarView, string> = {
  explorer: "Explorer",
  search: "Cari",
  frogstare: "Frogstare",
  theme: "Tema & dekorasi",
  settings: "Pengaturan",
};

function fileIcon(name: string) {
  if (name.endsWith(".json")) return <FileJson2 className="size-3.5 text-warn" strokeWidth={1.75} />;
  if (name.endsWith(".css"))
    return <FileCode2 className="size-3.5 text-info" strokeWidth={1.75} />;
  if (name.endsWith(".svg"))
    return <ImageIcon className="size-3.5 text-lilac" strokeWidth={1.75} />;
  if (name.endsWith(".md"))
    return <FileText className="size-3.5 text-ink-muted" strokeWidth={1.75} />;
  return <FileCode2 className="size-3.5 text-accent" strokeWidth={1.75} />;
}

function Tree({
  nodes,
  depth = 0,
}: {
  nodes: FileNode[];
  depth?: number;
}) {
  const activePath = useWorkspace((s) => s.activePath);
  const openFile = useWorkspace((s) => s.openFile);
  const dirty = useWorkspace((s) => s.dirty);
  const [open, setOpen] = useState<Record<string, boolean>>({
    src: true,
    "src/components": true,
    "src/styles": true,
  });

  return (
    <ul className="select-none">
      {nodes.map((node) => {
        if (node.kind === "dir") {
          const expanded = open[node.path];
          return (
            <li key={node.path}>
              <button
                type="button"
                onClick={() => setOpen((prev) => ({ ...prev, [node.path]: !prev[node.path] }))}
                className="flex h-6 w-full items-center gap-1 rounded-[2px] pl-1 pr-2 text-left font-mono text-[11.5px] text-ink-dim transition-colors hover:bg-raised/60"
                style={{ paddingLeft: `${4 + depth * 12}px` }}
              >
                {expanded ? (
                  <ChevronDown className="size-3 text-ink-faint" strokeWidth={2} />
                ) : (
                  <ChevronRight className="size-3 text-ink-faint" strokeWidth={2} />
                )}
                <FolderOpen className="size-3.5 text-ink-muted" strokeWidth={1.75} />
                <span className="truncate">{node.name}</span>
              </button>
              {expanded && node.children && <Tree nodes={node.children} depth={depth + 1} />}
            </li>
          );
        }

        const active = activePath === node.path;
        return (
          <li key={node.path}>
            <button
              type="button"
              onClick={() => openFile(node.path)}
              className={cn(
                "relative flex h-6 w-full items-center gap-1.5 rounded-[2px] pr-2 text-left font-mono text-[11.5px] transition-colors",
                active ? "bg-raised text-ink" : "text-ink-muted hover:bg-raised/50 hover:text-ink-dim",
              )}
              style={{ paddingLeft: `${20 + depth * 12}px` }}
            >
              {active && <span className="absolute left-0 top-0 h-full w-[2px] bg-accent" />}
              {fileIcon(node.name)}
              <span className="truncate">{node.name}</span>
              {dirty[node.path] && (
                <span className="ml-auto size-1.5 rounded-full bg-warn" aria-label="Belum disimpan" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function ExplorerView() {
  const tree = useWorkspace((s) => s.tree);
  const toast = useApp((s) => s.toast);

  return (
    <div className="py-1">
      <div className="flex items-center justify-between px-3 pb-1">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
          Proyek
        </span>
        <button
          type="button"
          onClick={() =>
            toast({
              title: "Berkas baru",
              description: "Pilih nama berkas dulu sebelum dibuat.",
              tone: "default",
            })
          }
          className="font-mono text-[10px] text-ink-faint transition-colors hover:text-ink"
        >
          + baru
        </button>
      </div>
      <Tree nodes={tree} />
    </div>
  );
}

function SearchView() {
  const [query, setQuery] = useState("cozy");
  const openFile = useWorkspace((s) => s.openFile);

  const results = query.trim()
    ? [
        { path: "src/App.tsx", line: 6, text: "const [cozy, setCozy] = useState(true);" },
        { path: "src/components/Hero.tsx", line: 9, text: "const [note, setNote] = useState(\"\");" },
        { path: "README.md", line: 12, text: "Palet mengikuti Everforest." },
      ]
    : [];

  return (
    <div className="p-2.5">
      <div className="flex items-center gap-1.5 rounded-[2px] border border-line bg-sunken px-2 py-1.5">
        <Search className="size-3.5 text-ink-faint" strokeWidth={2} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari di proyek"
          className="w-full bg-transparent font-mono text-[11.5px] text-ink outline-none placeholder:text-ink-faint"
        />
      </div>

      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
        {results.length} hasil
      </p>

      <ul className="mt-1.5 space-y-1">
        {results.map((result) => (
          <li key={`${result.path}-${result.line}`}>
            <button
              type="button"
              onClick={() => openFile(result.path)}
              className="w-full rounded-[2px] px-1.5 py-1.5 text-left transition-colors hover:bg-raised"
            >
              <span className="flex items-center gap-1 font-mono text-[10.5px] text-ink-muted">
                <FileCode2 className="size-3" strokeWidth={1.75} />
                {result.path}:{result.line}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[10.5px] text-ink-faint">
                {result.text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FrogstareView() {
  const openFile = useWorkspace((s) => s.openFile);
  const setPanel = useWorkspace((s) => s.setPanel);

  const tone = {
    warn: "text-warn",
    info: "text-info",
    error: "text-danger",
  };

  return (
    <div className="p-2.5">
      <p className="text-[11.5px] leading-5 text-ink-muted">
        Tiga temuan. Tidak ada yang menghalangi build.
      </p>
      <ul className="mt-2 space-y-1">
        {PROBLEMS.map((problem) => {
          const Icon =
            problem.severity === "info" ? Info : problem.severity === "error" ? ShieldAlert : TriangleAlert;
          return (
            <li key={problem.rule}>
              <button
                type="button"
                onClick={() => {
                  openFile(problem.file);
                  setPanel("problems");
                }}
                className="w-full rounded-[2px] border border-line bg-sunken/40 px-2 py-1.5 text-left transition-colors hover:bg-raised"
              >
                <span className="flex items-center gap-1.5">
                  <Icon className={cn("size-3.5 shrink-0", tone[problem.severity])} strokeWidth={2} />
                  <span className="truncate font-mono text-[10.5px] text-ink-dim">
                    {problem.file.split("/").pop()}:{problem.line}
                  </span>
                  <span className="ml-auto font-mono text-[9px] text-ink-faint">
                    {problem.rule}
                  </span>
                </span>
                <span className="mt-1 block text-[11px] leading-4 text-ink-muted">
                  {problem.message}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex items-center gap-1.5 rounded-[2px] border border-accent/25 bg-accent/8 px-2 py-1.5">
        <Sparkles className="size-3.5 text-accent" strokeWidth={2} />
        <p className="text-[10.5px] leading-4 text-ink-dim">
          Kode bersih di 6 berkas. Dekorasi menyala.
        </p>
      </div>
    </div>
  );
}

function ThemeView({ onSettings }: { onSettings: () => void }) {
  const theme = useApp((s) => s.theme);
  const setTheme = useApp((s) => s.setTheme);
  const decorations = useApp((s) => s.decorations);
  const toggleDecoration = useApp((s) => s.toggleDecoration);
  const setIntensity = useApp((s) => s.setIntensity);

  const decorationRows: { id: DecorationId; label: string }[] = [
    { id: "fireflies", label: "Kunang-kunang" },
    { id: "lily", label: "Teratai" },
    { id: "rain", label: "Hujan ringan" },
  ];

  return (
    <div className="p-2.5">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
        Palet
      </p>
      <ul className="mt-1.5 space-y-1">
        {THEMES.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setTheme(item.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-[2px] px-1.5 py-1.5 text-left transition-colors",
                item.id === theme ? "bg-raised" : "hover:bg-raised/60",
              )}
            >
              <span className="flex overflow-hidden rounded-[1px] border border-line-strong">
                {item.swatch.map((color) => (
                  <span key={color} className="size-2.5" style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="min-w-0 flex-1 truncate text-[11.5px] text-ink-dim">
                {item.name}
              </span>
              {item.id === theme && <Check className="size-3 text-accent" strokeWidth={2.5} />}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3 border-t border-line pt-2.5">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
          Dekorasi
        </p>
        <ul className="mt-1.5 space-y-1.5">
          {decorationRows.map((row) => (
            <li key={row.id} className="flex items-center justify-between">
              <span className="text-[11.5px] text-ink-dim">{row.label}</span>
              <Toggle
                checked={decorations[row.id]}
                onChange={() => toggleDecoration(row.id)}
                label={row.label}
              />
            </li>
          ))}
        </ul>

        <label className="mt-2.5 block">
          <span className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-faint">
            Intensitas
            <span className="text-ink-muted">{decorations.intensity}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={decorations.intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
            className="mt-1 h-1 w-full cursor-pointer appearance-none rounded-full bg-raised accent-[var(--green)]"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={onSettings}
        className="mt-3 flex w-full items-center justify-between rounded-[2px] border border-line bg-sunken px-2 py-1.5 text-[11px] text-ink-dim transition-colors hover:bg-raised"
      >
        <span className="flex items-center gap-1.5">
          <Settings2 className="size-3.5" strokeWidth={1.75} />
          Pengaturan lengkap
        </span>
        <span className="font-mono text-[9.5px] text-ink-faint">⌘,</span>
      </button>
    </div>
  );
}

function SettingsView({ onSettings }: { onSettings: () => void }) {
  const theme = useApp((s) => s.theme);
  return (
    <div className="p-2.5">
      <p className="mono-label">Preferensi</p>
      <ul className="mt-2 space-y-1 text-[11.5px] text-ink-muted">
        <li className="flex justify-between">
          <span>Tema</span>
          <span className="text-ink-dim">{themeMeta(theme).name}</span>
        </li>
        <li className="flex justify-between">
          <span>AI</span>
          <span className="text-ink-dim">Mati</span>
        </li>
        <li className="flex justify-between">
          <span>Pomodoro</span>
          <span className="text-ink-dim">25 / 5</span>
        </li>
      </ul>
      <button
        type="button"
        onClick={onSettings}
        className="mt-3 w-full rounded-[2px] bg-raised px-2 py-1.5 text-[11.5px] text-ink transition-colors hover:bg-hover"
      >
        Buka pengaturan
      </button>
    </div>
  );
}

export function Sidebar({ onSettings }: { onSettings: () => void }) {
  const view = useWorkspace((s) => s.sidebar);
  const projectName = useWorkspace((s) => s.projectName);

  return (
    <aside className="flex w-[258px] shrink-0 flex-col border-r border-line bg-panel">
      <header className="flex h-8 shrink-0 items-center justify-between border-b border-line px-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-faint">
          {titles[view]}
        </span>
        <span className="font-mono text-[9px] text-ink-faint">{projectName}</span>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {view === "explorer" && <ExplorerView />}
        {view === "search" && <SearchView />}
        {view === "frogstare" && <FrogstareView />}
        {view === "theme" && <ThemeView onSettings={onSettings} />}
        {view === "settings" && <SettingsView onSettings={onSettings} />}
      </div>

      <FrogFiCard />
    </aside>
  );
}
