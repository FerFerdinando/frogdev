"use client";

import { useState } from "react";
import { Check, KeyRound, Loader2, ShieldCheck } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { Meter } from "@/components/ui/Meter";
import { THEMES } from "@/lib/themes";
import { useApp, type DecorationId } from "@/lib/store";
import { STORAGE } from "@/lib/mock-projects";
import { cn } from "@/lib/cn";

const sections = [
  { id: "appearance", label: "Tampilan" },
  { id: "audio", label: "Audio" },
  { id: "froggy", label: "Froggy" },
  { id: "pomodoro", label: "Pomodoro" },
  { id: "ai", label: "AI" },
  { id: "account", label: "Akun" },
] as const;

type SectionId = (typeof sections)[number]["id"];

const providers = ["OpenAI", "Claude", "OpenRouter", "Antigravity", "Model lokal"];

export function SettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<SectionId>("appearance");

  const theme = useApp((s) => s.theme);
  const setTheme = useApp((s) => s.setTheme);
  const decorations = useApp((s) => s.decorations);
  const toggleDecoration = useApp((s) => s.toggleDecoration);
  const setIntensity = useApp((s) => s.setIntensity);
  const audio = useApp((s) => s.audio);
  const setAudio = useApp((s) => s.setAudio);
  const cycleTheme = useApp((s) => s.cycleTheme);
  const toast = useApp((s) => s.toast);

  const [froggy, setFroggy] = useState({ presence: true, quiet: false, stretch: true });
  const [aiOn, setAiOn] = useState(false);
  const [provider, setProvider] = useState("OpenRouter");
  const [apiKey, setApiKey] = useState("");
  const [testing, setTesting] = useState(false);

  const decorationRows: { id: DecorationId; label: string; hint: string }[] = [
    { id: "fireflies", label: "Kunang-kunang", hint: "Titik hangat yang melayang pelan." },
    { id: "lily", label: "Teratai", hint: "Di sudut kiri bawah editor." },
    { id: "rain", label: "Hujan ringan", hint: "Garis tipis, tanpa suara." },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Pengaturan"
      description="Semua preferensi disimpan di browser ini."
      width="lg"
      footer={
        <>
          <span className="mr-auto font-mono text-[10px] text-ink-faint">frogdev v0.9.4</span>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Tutup
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              onClose();
              toast({ title: "Preferensi tersimpan", tone: "success" });
            }}
          >
            Simpan
          </Button>
        </>
      }
    >
      <div className="flex gap-4">
        <nav className="w-[132px] shrink-0">
          <ul className="space-y-0.5">
            {sections.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={cn(
                    "relative w-full rounded-[2px] py-1.5 pl-2.5 pr-2 text-left text-[12.5px] transition-colors",
                    section === item.id
                      ? "bg-raised text-ink"
                      : "text-ink-muted hover:bg-raised/60 hover:text-ink-dim",
                  )}
                >
                  {section === item.id && (
                    <span className="absolute left-0 top-1/2 h-3.5 w-[2px] -translate-y-1/2 bg-accent" />
                  )}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-1 border-l border-line pl-4">
          {section === "appearance" && (
            <div className="space-y-4">
              <div>
                <p className="mono-label">Palet</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {THEMES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-[3px] border p-2 text-left transition-colors",
                        item.id === theme
                          ? "border-accent/45 bg-raised"
                          : "border-line hover:bg-raised/60",
                      )}
                    >
                      <span className="flex overflow-hidden rounded-[1px] border border-line-strong">
                        {item.swatch.map((color) => (
                          <span key={color} className="size-4" style={{ backgroundColor: color }} />
                        ))}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[12px] text-ink-dim">
                        {item.name}
                      </span>
                      {item.id === theme && <Check className="size-3.5 text-accent" strokeWidth={2.5} />}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={cycleTheme}
                  className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-faint hover:text-ink"
                >
                  ganti cepat ⌥T
                </button>
              </div>

              <div className="border-t border-line pt-3">
                <p className="mono-label">Dekorasi</p>
                <ul className="mt-2 space-y-2">
                  {decorationRows.map((row) => (
                    <li key={row.id} className="flex items-center justify-between gap-3">
                      <span>
                        <span className="block text-[12.5px] text-ink-dim">{row.label}</span>
                        <span className="block text-[11px] text-ink-faint">{row.hint}</span>
                      </span>
                      <Toggle
                        checked={decorations[row.id]}
                        onChange={() => toggleDecoration(row.id)}
                        label={row.label}
                      />
                    </li>
                  ))}
                </ul>
                <label className="mt-3 block">
                  <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                    Intensitas <span className="text-ink-muted">{decorations.intensity}%</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={decorations.intensity}
                    onChange={(event) => setIntensity(Number(event.target.value))}
                    className="mt-1.5 h-1 w-full cursor-pointer appearance-none rounded-full bg-raised accent-[var(--green)]"
                  />
                </label>
              </div>
            </div>
          )}

          {section === "audio" && (
            <div className="space-y-4">
              <div>
                <p className="mono-label">Stasiun</p>
                <ul className="mt-2 space-y-1">
                  {[
                    { id: "jfKfPfyJRdk", name: "Lofi beat for coding" },
                    { id: "4xDzrJKXOOY", name: "Night drive" },
                    { id: "5yx6BWlEVcY", name: "Jazzy afternoon" },
                  ].map((station) => (
                    <li key={station.id}>
                      <button
                        type="button"
                        onClick={() => setAudio({ stationId: station.id, started: false, playing: false })}
                        className={cn(
                          "flex w-full items-center justify-between rounded-[2px] border px-2 py-1.5 text-left text-[12.5px] transition-colors",
                          audio.stationId === station.id
                            ? "border-accent/40 bg-raised text-ink"
                            : "border-line text-ink-muted hover:bg-raised/60",
                        )}
                      >
                        {station.name}
                        {audio.stationId === station.id && (
                          <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
                            aktif
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <label className="block border-t border-line pt-3">
                <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                  Volume <span className="text-ink-muted">{audio.volume}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={audio.volume}
                  onChange={(event) => setAudio({ volume: Number(event.target.value) })}
                  className="mt-1.5 h-1 w-full cursor-pointer appearance-none rounded-full bg-raised accent-[var(--green)]"
                />
              </label>

              <p className="rounded-[2px] border border-line bg-sunken px-2.5 py-2 text-[11px] leading-5 text-ink-muted">
                Siaran diputar dari kanal resmi Lofi Girl lewat pemutar YouTube. Bila siaran
                berhenti, kartu Frog-Fi menampilkan tombol ganti stasiun.
              </p>
            </div>
          )}

          {section === "froggy" && (
            <div className="space-y-3">
              {[
                { key: "presence" as const, label: "Tampilkan Froggy", hint: "Maskot di sudut editor." },
                { key: "stretch" as const, label: "Ingatkan meregang", hint: "Saat jeda Pomodoro dimulai." },
                { key: "quiet" as const, label: "Jam tenang", hint: "Diam antara 22.00 dan 06.00." },
              ].map((row) => (
                <div key={row.key} className="flex items-center justify-between gap-3">
                  <span>
                    <span className="block text-[12.5px] text-ink-dim">{row.label}</span>
                    <span className="block text-[11px] text-ink-faint">{row.hint}</span>
                  </span>
                  <Toggle
                    checked={froggy[row.key]}
                    onChange={(next) => setFroggy((prev) => ({ ...prev, [row.key]: next }))}
                    label={row.label}
                  />
                </div>
              ))}
              <p className="border-t border-line pt-3 text-[11px] leading-5 text-ink-faint">
                Froggy tidak pernah membuka jendela atau meminta perhatian. Pesannya muncul
                paling lama sembilan detik.
              </p>
            </div>
          )}

          {section === "pomodoro" && (
            <div className="space-y-3">
              {[
                { label: "Sesi fokus", value: "25 menit" },
                { label: "Jeda singkat", value: "5 menit" },
                { label: "Jeda panjang", value: "15 menit" },
                { label: "Sesi sebelum jeda panjang", value: "4" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-b border-line pb-2 last:border-0"
                >
                  <span className="text-[12.5px] text-ink-dim">{row.label}</span>
                  <span className="font-mono text-[11.5px] text-ink-muted">{row.value}</span>
                </div>
              ))}
              <p className="text-[11px] leading-5 text-ink-faint">
                Timer berjalan di bilah status. Akhiran sesi memicu notifikasi dan pesan Froggy.
              </p>
            </div>
          )}

          {section === "ai" && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 rounded-[3px] border border-line bg-sunken px-2.5 py-2">
                <div className="flex gap-2">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="text-[12.5px] text-ink-dim">AI mati secara default</p>
                    <p className="text-[11px] leading-5 text-ink-faint">
                      Nyalakan hanya bila kamu ingin bantuan menulis kode.
                    </p>
                  </div>
                </div>
                <Toggle checked={aiOn} onChange={setAiOn} label="Aktifkan AI" />
              </div>

              <div className={cn("space-y-3", !aiOn && "pointer-events-none opacity-45")}>
                <div>
                  <p className="mono-label">Penyedia</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {providers.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setProvider(item)}
                        className={cn(
                          "rounded-[2px] border px-2 py-1 font-mono text-[10.5px] transition-colors",
                          provider === item
                            ? "border-accent/40 bg-accent/10 text-accent"
                            : "border-line text-ink-muted hover:bg-raised",
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="mono-label">Kunci API</span>
                  <div className="mt-1.5 flex items-center gap-1.5 rounded-[2px] border border-line bg-sunken px-2 py-1.5">
                    <KeyRound className="size-3.5 text-ink-faint" strokeWidth={1.75} />
                    <input
                      value={apiKey}
                      onChange={(event) => setApiKey(event.target.value)}
                      placeholder="sk-..."
                      type="password"
                      className="w-full bg-transparent font-mono text-[11.5px] text-ink outline-none placeholder:text-ink-faint"
                    />
                  </div>
                  <span className="mt-1 block text-[10.5px] text-ink-faint">
                    Disimpan di browser ini. Tidak dikirim ke server Frogdev.
                  </span>
                </label>

                <Button
                  variant="secondary"
                  size="sm"
                  disabled={testing}
                  onClick={() => {
                    setTesting(true);
                    window.setTimeout(() => {
                      setTesting(false);
                      toast({
                        title: apiKey ? "Koneksi berhasil" : "Kunci belum diisi",
                        description: apiKey
                          ? `${provider} merespons dalam 412 ms.`
                          : "Tempel kunci API milikmu untuk mencoba.",
                        tone: apiKey ? "success" : "warn",
                      });
                    }, 900);
                  }}
                >
                  {testing ? (
                    <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                  ) : null}
                  Uji koneksi
                </Button>
              </div>
            </div>
          )}

          {section === "account" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-[2px] border border-line bg-raised font-mono text-[12px] text-ink">
                  FF
                </span>
                <div>
                  <p className="text-[12.5px] text-ink">Ferdinando Ferdinand</p>
                  <p className="font-mono text-[10.5px] text-ink-faint">Fer@frog.dev</p>
                </div>
                <span className="ml-auto rounded-[2px] border border-line bg-sunken px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-ink-muted">
                  paket free
                </span>
              </div>

              <div className="border-t border-line pt-3">
                <div className="flex items-center justify-between text-[12px] text-ink-muted">
                  <span>Penyimpanan</span>
                  <span className="font-mono text-[11px]">
                    {STORAGE.usedMb} MB / {STORAGE.quotaMb} MB
                  </span>
                </div>
                <Meter value={STORAGE.usedMb} max={STORAGE.quotaMb} tone="accent" className="mt-1.5" />
                <p className="mt-1.5 text-[10.5px] text-ink-faint">
                  Sisa {STORAGE.quotaMb - STORAGE.usedMb} MB dari kuota Free. Pro memberi 10 GB dan
                  Frogdev Sync.
                </p>
              </div>

              <div className="flex gap-2 border-t border-line pt-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    toast({
                      title: "Paket Pro",
                      description: "Masa percobaan 14 hari tersedia tanpa kartu kredit.",
                      tone: "success",
                    })
                  }
                >
                  Coba Pro 14 hari
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast({ title: "Keluar", description: "Sesi lokal dihapus.", tone: "default" })}
                >
                  Keluar
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
