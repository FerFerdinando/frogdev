"use client";

import Link from "next/link";
import { Files, Search, ShieldAlert, Palette, Settings, ArrowLeft } from "lucide-react";
import { useWorkspace, type SidebarView } from "@/lib/workspace-store";
import { Tooltip } from "@/components/ui/Tooltip";
import { cn } from "@/lib/cn";
import { FrogMascot } from "@/components/mascot/FrogMascot";

const items: { id: SidebarView; icon: typeof Files; label: string }[] = [
  { id: "explorer", icon: Files, label: "Explorer" },
  { id: "search", icon: Search, label: "Cari" },
  { id: "frogstare", icon: ShieldAlert, label: "Frogstare" },
  { id: "theme", icon: Palette, label: "Tema & dekorasi" },
];

export function ActivityBar({ onSettings }: { onSettings: () => void }) {
  const sidebar = useWorkspace((s) => s.sidebar);
  const setSidebar = useWorkspace((s) => s.setSidebar);

  return (
    <nav className="flex w-12 shrink-0 flex-col items-center border-r border-line bg-sunken py-2">
      <Tooltip label="Kembali ke proyek" side="right">
        <Link
          href="/work"
          aria-label="Kembali ke proyek"
          className="mb-2 grid size-8 place-items-center rounded-[2px] text-ink-muted transition-colors hover:bg-raised hover:text-ink"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} />
        </Link>
      </Tooltip>

      <div className="mb-2 h-px w-6 bg-line" />

      {items.map((item) => {
        const Icon = item.icon;
        const active = sidebar === item.id;
        return (
          <Tooltip key={item.id} label={item.label} side="right">
            <button
              type="button"
              onClick={() => setSidebar(item.id)}
              aria-label={item.label}
              aria-pressed={active}
              className={cn(
                "relative mb-1 grid size-9 place-items-center rounded-[2px] transition-colors",
                active
                  ? "bg-raised text-ink"
                  : "text-ink-faint hover:bg-raised/60 hover:text-ink-dim",
              )}
            >
              {active && (
                <span className="absolute -left-[9px] top-1/2 h-4 w-[2px] -translate-y-1/2 bg-accent" />
              )}
              <Icon className="size-[17px]" strokeWidth={active ? 2 : 1.75} />
            </button>
          </Tooltip>
        );
      })}

      <div className="mt-auto flex flex-col items-center gap-1">
        <Tooltip label="Pengaturan" side="right">
          <button
            type="button"
            onClick={onSettings}
            aria-label="Pengaturan"
            className="grid size-9 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised/60 hover:text-ink-dim"
          >
            <Settings className="size-[17px]" strokeWidth={1.75} />
          </button>
        </Tooltip>
        <div className="grid size-7 place-items-center rounded-[2px] border border-line bg-panel">
          <FrogMascot size={18} animated={false} />
        </div>
      </div>
    </nav>
  );
}
