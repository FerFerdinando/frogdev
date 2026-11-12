import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Perubahan terbaru pada Frogdev.",
};

const releases = [
  {
    version: "v0.9.4",
    date: "12 Oktober 2026",
    title: "Frog-Fi dan tema komunitas",
    items: [
      "Stasiun Frog-Fi baru: Night Drive dan Rain on the Pond.",
      "Dekorasi kunang-kunang sekarang punya pengatur intensitas.",
      "Perbaikan: timer Pomodoro tidak lagi berhenti saat tab tidak aktif.",
    ],
  },
  {
    version: "v0.9.0",
    date: "28 September 2026",
    title: "Lillypad responsif",
    items: [
      "Pratinjau bisa diganti antara 390, 768, dan 1280 piksel.",
      "Pond mendukung riwayat perintah dan penyelesaian otomatis.",
      "Frogstare menampilkan temuan aksesibilitas untuk gambar tanpa alt.",
    ],
  },
  {
    version: "v0.8.2",
    date: "9 September 2026",
    title: "Beta tertutup",
    items: [
      "Dedicated Tools untuk React dan Vue.",
      "Tema Everforest terang dan gelap.",
      "Penyimpanan proyek di perangkat, ekspor ke zip.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[760px] flex-1 px-5 py-14">
        <p className="mono-label">Changelog</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-ink">
          Apa yang berubah di Frogdev
        </h1>
        <p className="mt-2 max-w-[520px] text-[13.5px] leading-7 text-ink-muted">
          Rilis stabil setiap bulan. Perbaikan kritis dikirim kapan saja, tanpa menunggu
          jadwal.
        </p>

        <ol className="mt-10 space-y-8">
          {releases.map((release) => (
            <li key={release.version} className="relative border-l border-line pl-5">
              <span className="absolute -left-[3px] top-1.5 size-[5px] rounded-full bg-accent" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[2px] border border-line bg-panel px-1.5 py-0.5 font-mono text-[10.5px] text-ink-dim">
                  {release.version}
                </span>
                <span className="font-mono text-[10.5px] text-ink-faint">{release.date}</span>
              </div>
              <h2 className="mt-2 text-[15px] font-medium text-ink">{release.title}</h2>
              <ul className="mt-2 space-y-1.5">
                {release.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[13px] leading-6 text-ink-muted">
                    <span className="mt-[9px] size-1 shrink-0 rounded-full bg-ink-faint" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  );
}
