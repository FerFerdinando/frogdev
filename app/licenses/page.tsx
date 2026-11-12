import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/marketing/Legal";

export const metadata: Metadata = {
  title: "Lisensi",
  description: "Sumber terbuka dan lisensi yang dipakai Frogdev.",
};

export default function LicensesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Lisensi"
      updated="1 Oktober 2026"
      intro="Frogdev berdiri di atas karya orang lain. Berikut komponen dan materi yang kami pakai, beserta lisensinya."
    >
      <LegalSection title="Palet Everforest">
        <p>
          Skema warna Everforest oleh sainnhe, dirilis di bawah MIT License. Palet ini menjadi
          dasar tema gelap dan terang Frogdev.
        </p>
        <p className="font-mono text-[11.5px] text-ink-faint">
          github.com/sainnhe/everforest
        </p>
      </LegalSection>

      <LegalSection title="Siaran Frog-Fi">
        <p>
          Siaran diputar dari kanal resmi Lofi Girl dan Chillhop melalui pemutar sematan YouTube.
          Frogdev tidak mengunduh, menyimpan, atau mendistribusikan ulang audio tersebut. Hak
          atas siaran tetap milik pemiliknya.
        </p>
      </LegalSection>

      <LegalSection title="Perangkat lunak">
        <p>
          Next.js (MIT), React (MIT), CodeMirror (MIT), Tailwind CSS (MIT), Zustand (MIT), dan
          Lucide (ISC). Daftar lengkap tersedia di berkas <span className="font-mono">package.json</span>{" "}
          pada repositori.
        </p>
      </LegalSection>

      <LegalSection title="Aset merek">
        <p>
          Maskot Froggy, wordmark, dan ilustrasi dekorasi dibuat untuk Frogdev dan tidak boleh
          dipakai untuk produk lain tanpa izin tertulis.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
