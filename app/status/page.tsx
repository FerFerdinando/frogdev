import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";

export const metadata: Metadata = {
  title: "Status",
  description: "Ketersediaan layanan Frogdev.",
};

const services = [
  { name: "Editor dan pratinjau", detail: "Berjalan di perangkat", uptime: "100%" },
  { name: "Frogdev Sync", detail: "Sinkronisasi proyek", uptime: "99,97%" },
  { name: "Frog-Fi", detail: "Siaran radio", uptime: "99,81%" },
  { name: "Akun dan pembayaran", detail: "Gateway lokal", uptime: "99,99%" },
];

const days = Array.from({ length: 60 }, (_, index) => {
  if (index === 41) return "warn";
  if (index === 42) return "warn";
  return "ok";
});

export default function StatusPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-14">
        <div className="flex items-center gap-2 rounded-[3px] border border-accent/30 bg-accent/8 px-3 py-2.5">
          <span className="size-2 rounded-full bg-accent" />
          <p className="text-[13px] text-ink">Semua sistem normal</p>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-ink-faint">
            diperiksa 1 menit lalu
          </span>
        </div>

        <h1 className="mt-8 text-[22px] font-semibold tracking-[-0.01em] text-ink">Layanan</h1>
        <ul className="mt-3 divide-y divide-line rounded-[4px] border border-line bg-panel">
          {services.map((service) => (
            <li key={service.name} className="flex items-center gap-3 px-3.5 py-3">
              <span className="size-1.5 rounded-full bg-accent" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-ink-dim">{service.name}</p>
                <p className="font-mono text-[10.5px] text-ink-faint">{service.detail}</p>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">{service.uptime}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-8 text-[13px] font-medium text-ink">60 hari terakhir</h2>
        <div className="mt-3 flex gap-[3px]">
          {days.map((state, index) => (
            <span
              key={index}
              title={state === "ok" ? "Operasional" : "Gangguan singkat"}
              className={`h-8 flex-1 rounded-[1px] ${
                state === "ok" ? "bg-accent/45" : "bg-warn/70"
              }`}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[9.5px] uppercase tracking-wider text-ink-faint">
          <span>60 hari lalu</span>
          <span>hari ini</span>
        </div>

        <h2 className="mt-8 text-[13px] font-medium text-ink">Riwayat</h2>
        <ol className="mt-2 space-y-3">
          <li className="border-l border-line pl-3">
            <p className="font-mono text-[10.5px] text-ink-faint">28 September 2026 · 14:12 WIB</p>
            <p className="mt-0.5 text-[12.5px] text-ink-dim">
              Siaran Frog-Fi terputus 4 menit karena perubahan kunci siaran. Stasiun dialihkan
              otomatis.
            </p>
          </li>
          <li className="border-l border-line pl-3">
            <p className="font-mono text-[10.5px] text-ink-faint">9 September 2026 · 09:40 WIB</p>
            <p className="mt-0.5 text-[12.5px] text-ink-dim">
              Waktu muat editor naik sesaat setelah rilis 0.8.2. Sudah kembali normal.
            </p>
          </li>
        </ol>
      </main>
      <Footer />
    </>
  );
}
