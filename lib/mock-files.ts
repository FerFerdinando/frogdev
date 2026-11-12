import type { Framework } from "@/lib/mock-projects";

export type FileNode = {
  name: string;
  path: string;
  kind: "file" | "dir";
  children?: FileNode[];
};

const reactApp = `import { useState } from "react";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import "./styles/theme.css";

export default function App() {
  const [cozy, setCozy] = useState(true);

  return (
    <main className="page">
      <Hero cozy={cozy} onToggle={() => setCozy(!cozy)} />
      <Gallery />
    </main>
  );
}
`;

const reactHero = `import { useState } from "react";

type HeroProps = {
  cozy: boolean;
  onToggle: () => void;
};

export default function Hero({ cozy, onToggle }: HeroProps) {
  const [note, setNote] = useState("");

  return (
    <header className="hero">
      <p className="eyebrow">Freelance web design</p>
      <h1>Ruang kerja yang tenang, hasil yang rapi.</h1>
      <p className="lede">
        Saya membangun antarmuka yang enak dipakai dan enak dipandang,
        dari landing page sampai dashboard internal.
      </p>

      <div className="actions">
        <button className="primary" onClick={onToggle}>
          {cozy ? "Mode tenang aktif" : "Aktifkan mode tenang"}
        </button>
        <a className="ghost" href="#karya">
          Lihat karya
        </a>
      </div>

      <input
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Catatan singkat untuk klien…"
      />
    </header>
  );
}
`;

const reactGallery = `const items = [
  { title: "Kasir UMKM", year: 2026, tag: "web app" },
  { title: "Landing Kopi", year: 2026, tag: "marketing" },
  { title: "Docs Frogdev", year: 2025, tag: "documentation" },
];

export default function Gallery() {
  return (
    <section id="karya" className="gallery">
      {items.map((item) => (
        <article key={item.title} className="card">
          <span className="tag">{item.tag}</span>
          <h3>{item.title}</h3>
          <p>{item.year}</p>
        </article>
      ))}
    </section>
  );
}
`;

const themeCss = `:root {
  --bg0: #2d353b;
  --bg1: #343f44;
  --fg: #d3c6aa;
  --green: #a7c080;
  --aqua: #83c092;
  --radius: 4px;
}

.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 64px 24px;
  color: var(--fg);
  background: var(--bg0);
}

.hero h1 {
  font-size: 40px;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.eyebrow {
  font-family: monospace;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--aqua);
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 28px;
}

.primary {
  background: var(--green);
  color: #232a2e;
  border-radius: var(--radius);
  padding: 10px 16px;
}
`;

const pkg = `{
  "name": "portfolio-2026",
  "private": true,
  "version": "0.3.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.0",
    "react-dom": "^19.3.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.1.0",
    "typescript": "^5.9.0",
    "vite": "^7.2.0"
  }
}
`;

const readme = `# portfolio-2026

Situs pribadi Ferdinando — satu halaman, tanpa dependency berat.

## Menjalankan

\`\`\`bash
npm install
npm run dev
\`\`\`

## Catatan

- Palet mengikuti Everforest.
- Semua ilustrasi berupa SVG inline.
- Target: muat di bawah 2 detik pada 3G cepat.
`;

const vueApp = `<script setup lang="ts">
import { ref } from "vue";
import HeroBlock from "./components/HeroBlock.vue";
import MenuGrid from "./components/MenuGrid.vue";

const shift = ref("pagi");
</script>

<template>
  <main class="pos">
    <HeroBlock :shift="shift" @change="shift = $event" />
    <MenuGrid :shift="shift" />
  </main>
</template>

<style scoped>
.pos {
  display: grid;
  gap: 16px;
  padding: 24px;
}
</style>
`;

const svelteApp = `<script lang="ts">
  import Hero from "./components/Hero.svelte";
  import Menu from "./components/Menu.svelte";

  let promo = $state(true);
</script>

<main class="page">
  <Hero {promo} onToggle={() => (promo = !promo)} />
  <Menu />
</main>

<style>
  .page {
    max-width: 880px;
    margin: 0 auto;
    padding: 48px 24px;
  }
</style>
`;

const meteorApp = `import { Meteor } from "meteor/meteor";
import { Template } from "meteor/templating";
import "./main.html";

Template.hello.onCreated(function () {
  this.subscribe("links");
});

Template.hello.helpers({
  counter() {
    return Session.get("counter");
  },
});
`;

type Bundle = { tree: FileNode[]; contents: Record<string, string> };

const baseTree: FileNode[] = [
  {
    name: "src",
    path: "src",
    kind: "dir",
    children: [
      { name: "components", path: "src/components", kind: "dir", children: [] },
      { name: "styles", path: "src/styles", kind: "dir", children: [] },
    ],
  },
  { name: "public", path: "public", kind: "dir", children: [] },
];

export function getBundle(framework: Framework, slug: string): Bundle {
  const mainPath =
    framework === "react"
      ? "src/App.tsx"
      : framework === "vue"
        ? "src/App.vue"
        : framework === "svelte"
          ? "src/App.svelte"
          : "client/main.js";

  const contents: Record<string, string> = {
    "package.json": pkg.replace('"portfolio-2026"', `"${slug}"`),
    "README.md": readme,
    "src/styles/theme.css": themeCss,
  };

  if (framework === "react") {
    contents["src/App.tsx"] = reactApp;
    contents["src/components/Hero.tsx"] = reactHero;
    contents["src/components/Gallery.tsx"] = reactGallery;
  } else if (framework === "vue") {
    contents["src/App.vue"] = vueApp;
    contents["src/components/HeroBlock.vue"] = `<script setup lang="ts">\ndefineProps<{ shift: string }>();\ndefineEmits<{ change: [value: string] }>();\n</script>\n\n<template>\n  <header class="hero">\n    <h1>Kasir yang tidak bikin repot</h1>\n    <p>Shift {{ shift }} · buka 08.00</p>\n  </header>\n</template>\n`;
    contents["src/components/MenuGrid.vue"] = `<script setup lang="ts">\nconst menu = [\n  { name: "Kopi susu", price: 22000 },\n  { name: "Americano", price: 18000 },\n  { name: "Matcha", price: 26000 },\n];\n</script>\n\n<template>\n  <ul class="grid">\n    <li v-for="item in menu" :key="item.name">\n      {{ item.name }} — {{ item.price }}\n    </li>\n  </ul>\n</template>\n`;
  } else if (framework === "svelte") {
    contents["src/App.svelte"] = svelteApp;
    contents["src/components/Hero.svelte"] = `<script lang="ts">\n  let { promo, onToggle } = $props();\n</script>\n\n<header class="hero">\n  <h1>Kopi musim hujan</h1>\n  {#if promo}\n    <p>Diskon 20% sampai akhir bulan.</p>\n  {/if}\n  <button onclick={onToggle}>Ubah promo</button>\n</header>\n`;
    contents["src/components/Menu.svelte"] = `<script lang="ts">\n  const menu = ["Espresso", "Latte", "Cold brew"];\n</script>\n\n<ul>\n  {#each menu as item}\n    <li>{item}</li>\n  {/each}\n</ul>\n`;
  } else {
    contents["client/main.js"] = meteorApp;
    contents["client/main.html"] = `<template name="hello">\n  <h1>Frogdev Meteor</h1>\n  <p>{{counter}}</p>\n</template>\n`;
  }

  const tree: FileNode[] = [
    {
      ...baseTree[0],
      children: [
        {
          name: "components",
          path: "src/components",
          kind: "dir",
          children: Object.keys(contents)
            .filter((p) => p.startsWith("src/components/"))
            .map((p) => ({ name: p.split("/").pop()!, path: p, kind: "file" as const })),
        },
        {
          name: "styles",
          path: "src/styles",
          kind: "dir",
          children: [{ name: "theme.css", path: "src/styles/theme.css", kind: "file" as const }],
        },
        { name: mainPath.split("/").pop()!, path: mainPath, kind: "file" as const },
      ],
    },
    {
      name: "public",
      path: "public",
      kind: "dir",
      children: [{ name: "favicon.svg", path: "public/favicon.svg", kind: "file" as const }],
    },
    { name: "package.json", path: "package.json", kind: "file" as const },
    { name: "README.md", path: "README.md", kind: "file" as const },
  ];

  contents["public/favicon.svg"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#2d353b"/><circle cx="12" cy="12" r="6" fill="#a7c080"/></svg>\n`;

  return { tree, contents };
}

export const PREVIEW_HTML = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  :root {
    --bg0: #2d353b; --bg1: #343f44; --fg: #d3c6aa; --dim: #9da9a0;
    --green: #a7c080; --aqua: #83c092; --yellow: #dbbc7f;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 56px 32px; background: var(--bg0); color: var(--fg);
    font-family: ui-sans-serif, system-ui, sans-serif;
  }
  .eyebrow { font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: .18em;
    text-transform: uppercase; color: var(--aqua); margin: 0 0 14px; }
  h1 { font-size: 38px; line-height: 1.1; letter-spacing: -.02em; margin: 0 0 14px; max-width: 12ch; }
  .lede { color: var(--dim); max-width: 46ch; line-height: 1.7; margin: 0 0 26px; font-size: 14px; }
  .actions { display: flex; gap: 10px; }
  .btn { border: 0; border-radius: 2px; padding: 10px 16px; font-size: 13px; cursor: pointer; }
  .primary { background: var(--green); color: #232a2e; font-weight: 600; }
  .ghost { background: transparent; color: var(--fg); border: 1px solid rgba(211,198,170,.2); }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 40px; }
  .card { border: 1px solid rgba(211,198,170,.12); border-radius: 4px; padding: 16px; background: var(--bg1); }
  .card span { font-family: ui-monospace, monospace; font-size: 9px; letter-spacing: .16em;
    text-transform: uppercase; color: var(--yellow); }
  .card h3 { margin: 10px 0 4px; font-size: 14px; font-weight: 500; }
  .card p { margin: 0; font-size: 12px; color: var(--dim); }
</style>
</head>
<body>
  <p class="eyebrow">Freelance web design</p>
  <h1>Ruang kerja yang tenang, hasil yang rapi.</h1>
  <p class="lede">Saya membangun antarmuka yang enak dipakai dan enak dipandang, dari landing page sampai dashboard internal.</p>
  <div class="actions">
    <button class="btn primary">Mode tenang aktif</button>
    <button class="btn ghost">Lihat karya</button>
  </div>
  <div class="grid">
    <div class="card"><span>web app</span><h3>Kasir UMKM</h3><p>2026</p></div>
    <div class="card"><span>marketing</span><h3>Landing Kopi</h3><p>2026</p></div>
    <div class="card"><span>docs</span><h3>Docs Frogdev</h3><p>2025</p></div>
  </div>
</body>
</html>`;
