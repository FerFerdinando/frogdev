export type Framework = "react" | "vue" | "svelte" | "meteor";

export type Project = {
  slug: string;
  name: string;
  framework: Framework;
  updated: string;
  fileCount: number;
  tint: [string, string];
  note: string;
};

export const FRAMEWORKS: { id: Framework; label: string; hint: string }[] = [
  { id: "react", label: "React", hint: "Vite + TS" },
  { id: "vue", label: "Vue", hint: "Vite + TS" },
  { id: "svelte", label: "Svelte", hint: "Vite" },
  { id: "meteor", label: "Meteor", hint: "beta" },
];

export const PROJECTS: Project[] = [
  {
    slug: "portfolio-2026",
    name: "portfolio-2026",
    framework: "react",
    updated: "2 jam lalu",
    fileCount: 12,
    tint: ["#a7c080", "#7fbbb3"],
    note: "Situs pribadi, satu halaman",
  },
  {
    slug: "kasir-umkm",
    name: "kasir-umkm",
    framework: "vue",
    updated: "kemarin",
    fileCount: 24,
    tint: ["#dbbc7f", "#e69875"],
    note: "Aplikasi kasir untuk kedai kopi",
  },
  {
    slug: "landing-kopi",
    name: "landing-kopi",
    framework: "svelte",
    updated: "3 hari lalu",
    fileCount: 9,
    tint: ["#e69875", "#d699b6"],
    note: "Halaman promo musiman",
  },
  {
    slug: "docs-frogdev",
    name: "docs-frogdev",
    framework: "react",
    updated: "5 hari lalu",
    fileCount: 31,
    tint: ["#7fbbb3", "#83c092"],
    note: "Dokumentasi produk",
  },
  {
    slug: "toko-bunga",
    name: "toko-bunga",
    framework: "vue",
    updated: "1 minggu lalu",
    fileCount: 17,
    tint: ["#d699b6", "#a7c080"],
    note: "Katalog dan pemesanan",
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];
}

export const STORAGE = { usedMb: 214, quotaMb: 200, quotaProMb: 10240 };
