import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/marketing/Legal";

export const metadata: Metadata = {
  title: "Ketentuan layanan",
  description: "Ketentuan penggunaan Frogdev.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Ketentuan Layanan"
      updated="1 Oktober 2026"
      intro="Ketentuan ini mengatur penggunaan Frogdev, sebuah lingkungan pengembangan berbasis web. Dengan membuat akun, kamu menyetujui ketentuan di bawah ini."
    >
      <LegalSection title="1. Layanan">
        <p>
          Frogdev menyediakan editor, pratinjau, terminal, dan fitur pendukung yang berjalan di
          peramban. Layanan disediakan apa adanya selama masa beta, dan fitur dapat berubah
          sebelum rilis stabil.
        </p>
      </LegalSection>

      <LegalSection title="2. Akun">
        <p>
          Kamu bertanggung jawab menjaga kata sandi dan aktivitas yang terjadi di akunmu. Satu
          akun untuk satu orang. Akun dapat dihapus kapan saja dari halaman pengaturan.
        </p>
      </LegalSection>

      <LegalSection title="3. Langganan dan pembatalan">
        <p>
          Paket Pro ditagih bulanan atau tahunan dalam Rupiah melalui gateway pembayaran lokal.
          Masa percobaan 14 hari tidak memerlukan kartu kredit. Pembatalan berlaku pada akhir
          periode berjalan, dan proyek tetap dapat diekspor setelahnya.
        </p>
      </LegalSection>

      <LegalSection title="4. Konten pengguna">
        <p>
          Kode dan aset yang kamu tulis tetap milikmu. Kami tidak mengklaim hak atasnya dan tidak
          memakainya untuk melatih model. Kamu memastikan bahwa materi yang diunggah tidak
          melanggar hak pihak lain.
        </p>
      </LegalSection>

      <LegalSection title="5. Penggunaan yang wajar">
        <p>
          Dilarang memakai Frogdev untuk menyebarkan malware, menyerang layanan lain, atau
          membebani infrastruktur secara berlebihan. Kami dapat menangguhkan akun yang melanggar
          setelah pemberitahuan.
        </p>
      </LegalSection>

      <LegalSection title="6. Ketersediaan">
        <p>
          Target ketersediaan layanan adalah 99,5% per bulan, tidak termasuk pemeliharaan yang
          diumumkan sebelumnya. Karena eksekusi kode berjalan di perangkat pengguna, gangguan
          pada penyedia cloud tidak menghentikan pekerjaan yang sedang berlangsung.
        </p>
      </LegalSection>

      <LegalSection title="7. Perubahan dan hukum yang berlaku">
        <p>
          Perubahan material diumumkan lewat changelog dan email terdaftar sekurangnya 14 hari
          sebelum berlaku. Ketentuan ini tunduk pada hukum Republik Indonesia.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
