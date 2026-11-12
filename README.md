# Frogdev

Web IDE yang membuat ngoding terasa lebih tenang. Editor, pratinjau, terminal, dan
radio lo-fi dalam satu tab — tanpa instalasi.

Repositori ini berisi **purwarupa antarmuka Frogdev**: seluruh layar, tombol, dan
alur utama sudah dapat dipakai, dengan mesin yang disederhanakan agar bisa berjalan
sebagai situs statis di Vercel.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
```

Node 20+ dan npm. Tidak ada variabel lingkungan yang dibutuhkan.

## Peta halaman

| Rute | Isi |
|---|---|
| `/` | Landing: hero, empat fitur, harga |
| `/work` | Daftar proyek, proyek baru, kuota penyimpanan |
| `/work/[slug]` | Ruang kerja: file tree, editor, pratinjau, Pond, Frogstare, Frog-Fi |
| `/changelog` | Riwayat rilis |
| `/about` | Tim dan latar belakang |
| `/status` | Ketersediaan layanan |
| `/privacy`, `/terms`, `/licenses` | Dokumen legal |

## Yang berfungsi

- **Empat tema** (Everforest gelap/terang, Lotus Pond, Midnight Rain) dengan pergantian langsung.
- **Dekorasi**: kunang-kunang, teratai, hujan ringan — masing-masing bisa dimatikan, dengan pengatur intensitas.
- **Editor** CodeMirror dengan tema Everforest, tab, penyuntingan, `⌘S` untuk menyimpan, dan status "belum disimpan".
- **Frog-Fi** memutar siaran resmi Lofi Girl lewat pemutar YouTube, dengan kontrol putar/jeda dan volume sendiri.
- **Pomodoro** di bilah status: hitung mundur, pergantian sesi fokus/jeda, dan notifikasi.
- **Pond** menerima perintah `ls`, `npm run dev`, `git status`, `help`, dan `clear`.
- **Frogstare** menampilkan temuan dan melompat ke berkas terkait.
- **Command palette** (`⌘K`) dan **pengaturan** (`⌘,`).
- Semua preferensi disimpan di `localStorage` (`frogdev`).

## Yang disederhanakan

- Eksekusi kode, `npm install`, dan dev server belum nyata: pratinjau memakai
  halaman contoh per proyek.
- Autentikasi, pembayaran, dan Frogdev Sync berupa alur antarmuka.
- Lint, AI, dan terminal menjawab dari data contoh di `lib/`.

## Susunan

```
app/            rute App Router
components/     marketing · dashboard · shell · workspace · frogfi · mascot · theme · ui
lib/            store (zustand) · tema · data contoh · tema editor · pratinjau
PLAN.md         rencana pembangunan dan keputusan desain
```

## Lisensi

Kode aplikasi: lihat `app/licenses`. Palet Everforest oleh sainnhe (MIT). Siaran
Frog-Fi diputar dari kanal resmi melalui pemutar sematan YouTube.
