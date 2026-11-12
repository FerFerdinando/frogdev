import { PREVIEW_HTML } from "@/lib/mock-files";

type Card = { tag: string; title: string; meta: string };

type Config = {
  eyebrow: string;
  title: string;
  lede: string;
  primary: string;
  secondary: string;
  cards: Card[];
};

const CONFIG: Record<string, Config> = {
  "kasir-umkm": {
    eyebrow: "Point of sale",
    title: "Kasir yang tidak bikin repot.",
    lede: "Shift pagi, 34 transaksi, satu layar. Tanpa menu yang tersembunyi.",
    primary: "Mulai shift",
    secondary: "Lihat laporan",
    cards: [
      { tag: "minuman", title: "Kopi susu", meta: "Rp 22.000" },
      { tag: "minuman", title: "Americano", meta: "Rp 18.000" },
      { tag: "makanan", title: "Roti bakar", meta: "Rp 15.000" },
    ],
  },
  "landing-kopi": {
    eyebrow: "Promo musiman",
    title: "Kopi musim hujan, lebih hangat.",
    lede: "Diskon 20% untuk semua menu panas sampai akhir bulan. Dine-in dan take away.",
    primary: "Pesan sekarang",
    secondary: "Lihat menu",
    cards: [
      { tag: "hot", title: "Espresso", meta: "Rp 18.000" },
      { tag: "hot", title: "Latte", meta: "Rp 24.000" },
      { tag: "cold", title: "Cold brew", meta: "Rp 26.000" },
    ],
  },
  "docs-frogdev": {
    eyebrow: "Dokumentasi",
    title: "Semua yang perlu kamu tahu.",
    lede: "Panduan singkat untuk memulai, mengatur tema, dan memakai Froggy tanpa mengganggu fokus.",
    primary: "Mulai cepat",
    secondary: "Buka referensi",
    cards: [
      { tag: "dasar", title: "Memulai", meta: "4 menit" },
      { tag: "tools", title: "Dedicated tools", meta: "6 menit" },
      { tag: "audio", title: "Frog-Fi", meta: "3 menit" },
    ],
  },
  "toko-bunga": {
    eyebrow: "Toko bunga",
    title: "Rangkaian segar, dikirim hari ini.",
    lede: "Dirakit pagi ini, dikirim sore. Bisa tambah kartu ucapan tanpa biaya.",
    primary: "Pilih rangkaian",
    secondary: "Cek ongkir",
    cards: [
      { tag: "buket", title: "Peony", meta: "Rp 180.000" },
      { tag: "buket", title: "Lily", meta: "Rp 150.000" },
      { tag: "daun", title: "Eucalyptus", meta: "Rp 90.000" },
    ],
  },
};

const card = (item: Card) =>
  `<div class="card"><span>${item.tag}</span><h3>${item.title}</h3><p>${item.meta}</p></div>`;

export function buildPreviewHtml(slug: string) {
  const config = CONFIG[slug];
  if (!config) return PREVIEW_HTML;

  return PREVIEW_HTML.replace(
    '<p class="eyebrow">Freelance web design</p>',
    `<p class="eyebrow">${config.eyebrow}</p>`,
  )
    .replace(
      "<h1>Ruang kerja yang tenang, hasil yang rapi.</h1>",
      `<h1>${config.title}</h1>`,
    )
    .replace(/<p class="lede">[\s\S]*?<\/p>/, `<p class="lede">${config.lede}</p>`)
    .replace(
      /<div class="grid">[\s\S]*?<\/div>\s*<\/body>/,
      `<div class="grid">${config.cards.map(card).join("")}</div>\n</body>`,
    )
    .replace("Mode tenang aktif", config.primary)
    .replace("Lihat karya", config.secondary);
}
