"use client";

import { useState } from "react";
import { X, Columns2, MoreHorizontal, Lock } from "lucide-react";
import { useWorkspace } from "@/lib/workspace-store";
import { useApp } from "@/lib/store";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

function base(path: string) {
  return path.split("/").pop() ?? path;
}

export function Tabs() {
  const openTabs = useWorkspace((s) => s.openTabs);
  const activePath = useWorkspace((s) => s.activePath);
  const setActive = useWorkspace((s) => s.setActive);
  const closeTab = useWorkspace((s) => s.closeTab);
  const dirty = useWorkspace((s) => s.dirty);
  const save = useWorkspace((s) => s.save);
  const toast = useApp((s) => s.toast);

  const [pending, setPending] = useState<string | null>(null);

  const requestClose = (path: string) => {
    if (dirty[path]) setPending(path);
    else closeTab(path);
  };

  return (
    <>
      <div className="flex h-9 shrink-0 items-stretch overflow-x-auto border-b border-line bg-panel">
        {openTabs.map((path) => {
          const active = path === activePath;
          return (
            <div
              key={path}
              className={cn(
                "group relative flex min-w-0 items-center gap-1.5 border-r border-line pl-3 pr-1.5",
                active ? "bg-canvas" : "bg-panel hover:bg-raised/40",
              )}
            >
              {active && <span className="absolute inset-x-0 top-0 h-[2px] bg-accent-soft" />}
              <button
                type="button"
                onClick={() => setActive(path)}
                className={cn(
                  "max-w-[190px] truncate font-mono text-[11.5px] transition-colors",
                  active ? "text-ink" : "text-ink-muted hover:text-ink-dim",
                )}
              >
                {base(path)}
              </button>
              <button
                type="button"
                onClick={() => requestClose(path)}
                aria-label={`Tutup ${base(path)}`}
                className="grid size-4 shrink-0 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-hover hover:text-ink"
              >
                {dirty[path] ? (
                  <>
                    <span className="size-1.5 rounded-full bg-warn group-hover:hidden" />
                    <X className="hidden size-3 group-hover:block" strokeWidth={2} />
                  </>
                ) : (
                  <X className="size-3" strokeWidth={2} />
                )}
              </button>
            </div>
          );
        })}

        <div className="ml-auto flex items-center gap-0.5 px-2">
          <button
            type="button"
            aria-label="Bagi editor"
            onClick={() =>
              toast({
                title: "Editor terbagi",
                description: "Tampilan dua kolom aktif untuk berkas ini.",
                tone: "default",
              })
            }
            className="grid size-6 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
          >
            <Columns2 className="size-3.5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label="Aksi lain"
            onClick={() =>
              toast({
                title: "Aksi berkas",
                description: "Ganti nama, duplikat, dan hapus ada di menu konteks.",
                tone: "default",
              })
            }
            className="grid size-6 place-items-center rounded-[2px] text-ink-faint transition-colors hover:bg-raised hover:text-ink"
          >
            <MoreHorizontal className="size-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <Modal
        open={pending !== null}
        onClose={() => setPending(null)}
        title="Simpan perubahan?"
        description={pending ? `${base(pending)} punya perubahan yang belum disimpan.` : undefined}
        width="sm"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setPending(null)}>
              Batal
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (pending) closeTab(pending);
                setPending(null);
              }}
            >
              Buang
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (pending) {
                  save(pending);
                  closeTab(pending);
                  toast({ title: "Tersimpan", tone: "success" });
                }
                setPending(null);
              }}
            >
              Simpan
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-2 rounded-[2px] border border-line bg-sunken px-2.5 py-2">
          <Lock className="mt-0.5 size-3.5 shrink-0 text-ink-faint" strokeWidth={1.75} />
          <p className="text-[12px] leading-5 text-ink-muted">
            Berkas disimpan ke penyimpanan perangkat. Frogdev Sync mengirim salinannya bila
            diaktifkan.
          </p>
        </div>
      </Modal>
    </>
  );
}
