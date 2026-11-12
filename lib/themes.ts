export type ThemeId =
  | "everforest-dark"
  | "everforest-light"
  | "lotus-pond"
  | "midnight-rain";

export type ThemeMeta = {
  id: ThemeId;
  name: string;
  note: string;
  mode: "dark" | "light";
  swatch: [string, string, string];
};

export const THEMES: ThemeMeta[] = [
  {
    id: "everforest-dark",
    name: "Everforest Dark",
    note: "Bawaan",
    mode: "dark",
    swatch: ["#2d353b", "#a7c080", "#d3c6aa"],
  },
  {
    id: "everforest-light",
    name: "Everforest Light",
    note: "Terang",
    mode: "light",
    swatch: ["#fdf6e3", "#8da101", "#5c6a72"],
  },
  {
    id: "lotus-pond",
    name: "Lotus Pond",
    note: "Sejuk",
    mode: "dark",
    swatch: ["#253036", "#7fbbb3", "#cdd9cd"],
  },
  {
    id: "midnight-rain",
    name: "Midnight Rain",
    note: "Malam",
    mode: "dark",
    swatch: ["#262b36", "#8ba9de", "#ccd1d9"],
  },
];

export const DEFAULT_THEME: ThemeId = "everforest-dark";

export function themeMeta(id: ThemeId): ThemeMeta {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
