export type Problem = {
  file: string;
  line: number;
  column: number;
  severity: "warn" | "info" | "error";
  message: string;
  rule: string;
};

export const PROBLEMS: Problem[] = [
  {
    file: "src/components/Hero.tsx",
    line: 21,
    column: 7,
    severity: "warn",
    message: "Gambar belum punya teks alternatif. Pembaca layar akan melewatinya.",
    rule: "a11y/img-alt",
  },
  {
    file: "src/styles/theme.css",
    line: 24,
    column: 1,
    severity: "info",
    message: "Kontras teks 3.9:1, sedikit di bawah 4.5:1 untuk ukuran ini.",
    rule: "a11y/contrast",
  },
  {
    file: "src/App.tsx",
    line: 6,
    column: 17,
    severity: "warn",
    message: "State tidak dipakai di komponen lain. Bisa dihapus.",
    rule: "react/unused-state",
  },
];
