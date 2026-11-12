"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FrogMascot } from "@/components/mascot/FrogMascot";
import { cn } from "@/lib/cn";

const lines = [
  "Halo. Proyek ini tersimpan di perangkatmu, bukan di server kami.",
  "Kalau build-nya hijau, aku lompat sekali. Pelan-pelan saja.",
  "Sudah lama duduk? Pomodoro di kanan bawah masih kosong.",
  "Radio lo-fi ada di sidebar kiri. Volume bisa diatur dari sana.",
  "Simpan dengan ⌘S. Aku tidak akan menutupi kode yang sedang kamu tulis.",
];

export function FroggyBubble() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 9000);
    return () => window.clearTimeout(timer);
  }, [visible, index]);

  return (
    <div className="pointer-events-none absolute bottom-3 right-3 z-20 flex items-end gap-2">
      <div
        className={cn(
          "pointer-events-auto max-w-[286px] rounded-[4px] border border-accent/25 bg-panel/95 px-3 py-2 shadow-xl backdrop-blur-sm transition-all duration-200",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0",
        )}
      >
        <div className="flex items-start gap-2">
          <p className="text-[11.5px] leading-5 text-ink-dim">{lines[index % lines.length]}</p>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Tutup pesan Froggy"
            className="-mr-1 -mt-0.5 rounded-[2px] p-0.5 text-ink-faint transition-colors hover:text-ink"
          >
            <X className="size-3" strokeWidth={2} />
          </button>
        </div>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-faint">
          froggy · motivator
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setIndex((v) => v + 1);
          setVisible(true);
        }}
        aria-label="Sapa Froggy"
        className="pointer-events-auto grid size-9 place-items-center rounded-[3px] border border-line bg-panel/90 shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.04]"
      >
        <FrogMascot size={24} mood={index % 2 === 0 ? "idle" : "happy"} />
      </button>
    </div>
  );
}
