"use client";

import { CheckCircle2, Info, TriangleAlert, XCircle, X } from "lucide-react";
import { useApp, type ToastTone } from "@/lib/store";
import { cn } from "@/lib/cn";

const icons = {
  default: Info,
  success: CheckCircle2,
  warn: TriangleAlert,
  danger: XCircle,
};

const tones: Record<ToastTone, string> = {
  default: "text-info",
  success: "text-accent",
  warn: "text-warn",
  danger: "text-danger",
};

export function Toaster() {
  const toasts = useApp((s) => s.toasts);
  const dismiss = useApp((s) => s.dismissToast);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[9300] flex w-[320px] flex-col gap-2"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.tone];
        return (
          <div
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex items-start gap-2.5 rounded-[4px] border border-line-strong bg-panel/95 px-3 py-2.5 shadow-xl backdrop-blur-sm"
          >
            <Icon className={cn("mt-0.5 size-4 shrink-0", tones[toast.tone])} strokeWidth={1.75} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium leading-5 text-ink">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-[11.5px] leading-4 text-ink-muted">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Tutup notifikasi"
              className="-mr-1 -mt-0.5 rounded-[2px] p-1 text-ink-faint transition-colors hover:bg-raised hover:text-ink"
            >
              <X className="size-3" strokeWidth={2} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
