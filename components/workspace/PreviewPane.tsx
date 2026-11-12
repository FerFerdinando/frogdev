"use client";

import { useMemo } from "react";
import { Monitor, RotateCw, Smartphone, Tablet, ExternalLink, Ellipsis } from "lucide-react";
import { useWorkspace, type Device } from "@/lib/workspace-store";
import { useApp } from "@/lib/store";
import { buildPreviewHtml } from "@/lib/preview-html";
import { cn } from "@/lib/cn";

const devices: { id: Device; icon: typeof Monitor; label: string; width: string }[] = [
  { id: "mobile", icon: Smartphone, label: "390 px", width: "390px" },
  { id: "tablet", icon: Tablet, label: "768 px", width: "768px" },
  { id: "desktop", icon: Monitor, label: "1280 px", width: "100%" },
];

export function PreviewPane() {
  const device = useWorkspace((s) => s.device);
  const setDevice = useWorkspace((s) => s.setDevice);
  const previewKey = useWorkspace((s) => s.previewKey);
  const refresh = useWorkspace((s) => s.refreshPreview);
  const projectName = useWorkspace((s) => s.projectName);
  const toast = useApp((s) => s.toast);

  const html = useMemo(() => buildPreviewHtml(projectName), [projectName]);

  const current = devices.find((d) => d.id === device) ?? devices[2];

  return (
    <div className="hidden w-[38%] min-w-[300px] flex-col border-l border-line bg-panel xl:flex">
      <div className="flex h-8 shrink-0 items-center gap-1 border-b border-line px-2">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-faint">
          Lillypad
        </span>
        <span className="ml-1 rounded-[2px] border border-line bg-sunken px-1.5 py-0.5 font-mono text-[9.5px] text-ink-faint">
          localhost:5173
        </span>

        <div className="ml-auto flex items-center gap-0.5">
          {devices.map((item) => {
            const Icon = item.icon;
            const active = item.id === device;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                aria-label={`Lebar ${item.label}`}
                aria-pressed={active}
                className={cn(
                  "grid size-6 place-items-center rounded-[2px] transition-colors",
                  active ? "bg-raised text-ink" : "text-ink-faint hover:bg-raised/60 hover:text-ink-dim",
                )}
              >
                <Icon className="size-3.5" strokeWidth={1.75} />
              </button>
            );
          })}
          <span className="mx-1 h-4 w-px bg-line" />
          <button
            type="button"
            onClick={refresh}
            aria-label="Muat ulang pratinjau"
            className="grid size-6 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
          >
            <RotateCw className="size-3.5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() =>
              toast({
                title: "Pratinjau dibuka di tab baru",
                description: "Berguna untuk memeriksa di layar penuh.",
                tone: "default",
              })
            }
            aria-label="Buka di tab baru"
            className="grid size-6 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
          >
            <ExternalLink className="size-3.5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() =>
              toast({
                title: "Opsi pratinjau",
                description: "Port, perangkat, dan cache bisa diatur di sini.",
                tone: "default",
              })
            }
            aria-label="Opsi pratinjau"
            className="grid size-6 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
          >
            <Ellipsis className="size-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 justify-center overflow-auto bg-sunken/50 p-2.5">
        <div
          className="h-full transition-[width] duration-200"
          style={{ width: current.width, maxWidth: "100%" }}
        >
          <iframe
            key={`${previewKey}-${device}`}
            title="Pratinjau proyek"
            srcDoc={html}
            sandbox="allow-scripts"
            className="size-full rounded-[2px] border border-line bg-canvas"
          />
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-line px-2 font-mono text-[9.5px] text-ink-faint">
        <span>{current.label}</span>
        <span className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-accent" />
          dev server
        </span>
      </div>
    </div>
  );
}
