import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/marketing/Legal";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Bagaimana Frogdev memperlakukan kode dan data pengguna.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Kebijakan Privasi"
      updated="1 Oktober 2026"
      intro="Kode adalah aset utama orang yang memakainya. Karena itu Frogdev menyimpan proyek di perangkat pengguna secara bawaan, dan hanya mengirim salinan ke cloud ketika Frogdev Sync dinyalakan."
    >
      <LegalSection title="1. Data yang kami simpan">
        <p>
          Untuk akun, kami menyimpan nama, alamat email, dan kata sandi yang di-hash. Untuk
          proyek, berkas disimpan di penyimpanan browser perangkat pengguna. Kami tidak memiliki
          salinan berkas tersebut kecuali Frogdev Sync aktif.
        </p>
      </LegalSection>

      <LegalSection title="2. Kunci API layanan AI">
        <p>
          Kunci API untuk OpenAI, Claude, OpenRouter, Antigravity, atau model lokal disimpan di
          browser pengguna dan dikirim langsung ke penyedia yang dipilih. Kunci tidak melewati
          server Frogdev dan tidak dicatat dalam log kami.
        </p>
      </LegalSection>

      <LegalSection title="3. Kode pengguna dan model AI">
        <p>
          Kami tidak memakai kode pengguna untuk melatih model, tidak menjualnya, dan tidak
          membagikannya kepada pihak ketiga. Bila pengguna menyalakan fitur AI dengan kunci
          sendiri, isi permintaan dikirim ke penyedia yang bersangkutan dan tunduk pada kebijakan
          penyedia tersebut.
        </p>
      </LegalSection>

      <LegalSection title="4. Siaran Frog-Fi">
        <p>
          Frog-Fi memutar siaran dari kanal resmi di YouTube melalui pemutar sematan. Saat pemutar
          dimuat, YouTube dapat menetapkan cookie atau pengenal perangkat sesuai kebijakannya
          sendiri. Pemutar tidak dimuat sebelum pengguna menekan tombol putar.
        </p>
      </LegalSection>

      <LegalSection title="5. Analitik">
        <p>
          Kami memakai analitik tanpa cookie pihak ketiga: hitungan kunjungan halaman, jenis
          peramban, dan peristiwa produk seperti &ldquo;proyek dibuat&rdquo;. Data ini tidak
          dapat dipakai untuk mengidentifikasi orang.
        </p>
      </LegalSection>

      <LegalSection title="6. Hak pengguna">
        <p>
          Pengguna dapat mengekspor seluruh proyek sebagai arsip zip dan menghapus akun kapan
          saja. Penghapusan akun menghapus data akun dalam 30 hari, sedangkan berkas yang hanya
          ada di perangkat tetap berada di perangkat pengguna.
        </p>
      </LegalSection>

      <LegalSection title="7. Kontak">
        <p>
          Pertanyaan tentang data dapat dikirim ke{" "}
          <a className="text-accent-soft underline underline-offset-2" href="mailto:Fer@frog.dev">
            Fer@frog.dev
          </a>
          . Kami menjawab dalam dua hari kerja.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
