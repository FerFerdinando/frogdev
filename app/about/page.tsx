import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { FrogMascot } from "@/components/mascot/FrogMascot";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tim di balik Frogdev.",
};

const team = [
  {
    name: "Ferdinando Ferdinand",
    role: "Founder & CEO",
    detail: "Strategi, pendanaan, dan hubungan komunitas.",
  },
  {
    name: "Bangkong Baskara",
    role: "CTO",
    detail: "Arsitektur, runtime browser, dan keamanan.",
  },
  {
    name: "Kongkang Kencana",
    role: "Head of Product & Design",
    detail: "Alur pengguna, antarmuka, tema dan dekorasi.",
  },
  {
    name: "Percil Perdana",
    role: "Community & Growth",
    detail: "Komunitas, kanal penjualan, program undangan.",
  },
  {
    name: "Kecebong Kartika",
    role: "Frontend Engineer",
    detail: "Editor, Lillypad, Pond, Frogstare.",
  },
  {
    name: "Kodok Kusuma",
    role: "Infra Engineer",
    detail: "Cloud, Frogdev Sync, pembayaran, pemantauan.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[860px] flex-1 px-5 py-14">
        <p className="mono-label">Tentang</p>
        <h1 className="mt-2 max-w-[620px] text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink">
          Kami membuat editor yang tidak menambah pekerjaan.
        </h1>
        <p className="mt-3 max-w-[560px] text-[13.5px] leading-7 text-ink-dim">
          Frogdev dimulai dari satu pengamatan: developer yang nyaman bekerja menghasilkan kerja
          yang lebih baik. Semua yang kami bangun mengikuti prinsip itu — kalau sebuah fitur
          menuntut perhatian tanpa diminta, fitur itu tidak masuk.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { value: "2026", label: "Berdiri di Bandung" },
            { value: "6", label: "Orang di tim inti" },
            { value: "99,5%", label: "Target ketersediaan" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-[4px] border border-line bg-panel p-3.5">
              <p className="font-mono text-[19px] text-ink">{stat.value}</p>
              <p className="mt-0.5 text-[11.5px] text-ink-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <h2 id="tim" className="mt-10 text-[15px] font-medium text-ink">
          Tim
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {team.map((person) => (
            <li
              key={person.name}
              className="flex gap-2.5 rounded-[4px] border border-line bg-panel p-3"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-[2px] border border-line bg-sunken">
                <FrogMascot size={22} animated={false} />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] text-ink">{person.name}</p>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                  {person.role}
                </p>
                <p className="mt-0.5 text-[11px] leading-5 text-ink-muted">{person.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex items-start gap-3 rounded-[4px] border border-line bg-panel p-4">
          <FrogMascot size={34} />
          <div>
            <p className="text-[13px] text-ink-dim">Ingin ikut membangun?</p>
            <p className="mt-0.5 text-[12px] leading-6 text-ink-muted">
              Kami membuka dua posisi pada tahun kedua: Support Engineer dan Radio Curator.
              Kirim catatan singkat ke{" "}
              <a className="text-accent-soft underline underline-offset-2" href="mailto:Fer@frog.dev">
                Fer@frog.dev
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
