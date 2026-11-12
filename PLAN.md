# Frogdev — Interactive Mockup Build Plan

**Goal:** A deployed, clickable product mockup of Frogdev that reads as a real shipping SaaS in beta.
No working IDE runtime. Every button responds with real in-world behaviour. Theme system + Frog-Fi
lo-fi audio are fully functional.

**Hosting:** Vercel, static, no env vars, no backend.
**Project location:** `./frogdev` (created at build time — this plan only defines it).

---

## 1. Decision log

| # | Decision | Why |
|---|---|---|
| 1 | **Marketing copy in Indonesian, app UI in English** | Realistic for an Indonesian devtool: landing speaks to local freelancers, the IDE speaks devtools convention. Matches the proposal's tone. |
| 2 | **Editor = CodeMirror 6, not Monaco** | Hand-built Everforest theme, ~90% smaller bundle, no CDN loader, no Next transpile pain. We control the aesthetic instead of inheriting VS Code chrome. |
| 3 | **Mascot = the pixel frog from `Maskot Frogdev(1).docx`, redrawn as SVG** | It's already the brand asset, and its colours map 1:1 onto Everforest (green body, cream belly, orange cheeks, dark eyes). Pixel art animates cheaply (blink/breathe) and reads as intentional, not stock. |
| 4 | **Frog-Fi = official Lofi Girl YouTube live stream via IFrame API, in a visible sidebar card** | Only legitimate way to use that audio. Visible card keeps us inside YouTube ToS. Custom play/volume UI on top. |
| 5 | **Radio card lives in the sidebar; collapses to a mini-player in the status bar** | Visible = more "product". Mini-player keeps it out of the way while coding. |
| 6 | **Square corners (2px / 4px)** | The proposal explicitly specifies `sudut persegi`. Also the main thing separating this from generic rounded SaaS. |
| 7 | **No word "demo", "mockup", "assignment", "placeholder" anywhere in UI** | Product is framed as `Beta`. Dead ends say what is coming ("Studio opens in Q1"), never "not implemented". |
| 8 | **Charts/diagrams style = monospace labels + 1px borders** | Matches the figures already in the proposal, so the site feels like one system. |

---

## 2. Stack

```
Next.js 15 (App Router)  ·  TypeScript
Tailwind CSS v4          ·  CSS variables for theme tokens
@uiw/react-codemirror + @codemirror/lang-{javascript,html,css,markdown}
zustand                  ·  client state (theme, audio, pomodoro, panels, toasts)
lucide-react             ·  icons only; no icon illustrations
next/font                ·  Inter + JetBrains Mono (self-hosted)
```

No animation library (CSS keyframes only). No UI kit. No backend, no API routes, no database.
Persistence = `localStorage` keyed `frogdev.*`.

---

## 3. File structure

```
frogdev/
├─ app/
│  ├─ layout.tsx                 # fonts, theme script (no-FOUC), <Providers>
│  ├─ page.tsx                   # landing
│  ├─ globals.css                # tokens, base, keyframes, noise, scrollbars
│  ├─ work/page.tsx              # dashboard (project grid)
│  ├─ work/[slug]/page.tsx       # workspace (the money shot)
│  ├─ pricing/page.tsx
│  ├─ changelog/page.tsx
│  ├─ privacy/page.tsx
│  ├─ terms/page.tsx
│  └─ not-found.tsx
├─ components/
│  ├─ marketing/  Nav · Hero · FeatureGrid · CozySection · PricingTable · Footer · WindowFrame
│  ├─ shell/      ActivityBar · Sidebar · FileTree · Tabs · StatusBar · CommandPalette · Toasts
│  ├─ workspace/  EditorPane · PreviewPane · DeviceToggle · TerminalPanel · Breadcrumbs
│  ├─ frogfi/     RadioCard · MiniPlayer · useYouTubePlayer
│  ├─ froggy/     FrogMascot · SpeechBubble · useFroggy
│  ├─ frogstare/  ProblemsPanel
│  ├─ pomodoro/   PomodoroWidget · usePomodoro
│  ├─ theme/      ThemeProvider · ThemePicker · DecorationLayer · PresetGrid
│  └─ ui/         Button · IconButton · Modal · Tooltip · Kbd · Meter · Tabs · Toggle
├─ lib/
│  ├─ store.ts                   # zustand slices: ui, theme, audio, pomodoro, toasts, projects
│  ├─ themes.ts                  # 4 palettes as token objects
│  ├─ mock-projects.ts           # 5 projects w/ plausible names + timestamps
│  ├─ mock-files.ts              # per-project file trees + file contents (React/Vue/Svelte)
│  ├─ mock-problems.ts           # 3 Frogstare findings per framework
│  ├─ copy.ts                    # landing + UI strings (id/en separated)
│  └─ youtube.ts                 # player factory, video ids, error → fallback
└─ public/
   ├─ audio/fallback-loop.mp3    # CC0 lo-fi loop (~90s), only used if stream fails
   ├─ og.png                     # 1200×630
   └─ mascot/frog.svg
```

---

## 4. Design tokens

`globals.css`, applied via `[data-theme="..."]` on `<html>`. Resolved at runtime from `localStorage`
in a blocking inline script to avoid a flash of the wrong theme.

### Everforest Dark (default)
```css
--bg-dim:#232a2e; --bg0:#2d353b; --bg1:#343f44; --bg2:#3d484d;
--bg3:#475258;   --bg4:#4f585e;
--fg:#d3c6aa;    --fg-dim:#9da9a0; --fg-muted:#859289; --fg-faint:#7a8478;
--green:#a7c080; --aqua:#83c092;   --blue:#7fbbb3;    --purple:#d699b6;
--yellow:#dbbc7f;--orange:#e69875; --red:#e67e80;
--border: color-mix(in oklab, var(--fg) 8%, transparent);
--border-strong: color-mix(in oklab, var(--fg) 16%, transparent);
--accent: var(--green);
```

### Everforest Light
`--bg0:#fdf6e3; --bg1:#efebd4; --bg2:#e6e2cc; --fg:#5c6a72; --green:#8da101;
--aqua:#35a77c; --blue:#3a94c5; --yellow:#dfa000; --orange:#f57d26; --red:#f85552;`

### Two extra moods (for the theme picker to feel real)
- **Lotus Pond** — aqua-forward dark, bg `#253036`
- **Midnight Rain** — blue/purple-forward dark

### Rules
- **90% neutral, accent only for state.** Nothing decorative gets a saturated colour except the mascot and the LIVE pill.
- Green = primary action / clean state. Aqua = active tab, focus ring. Yellow = warnings. Red = errors only.
- Borders, not shadows. Shadows only on modals and the landing hero frame.
- Radius: `2px` controls, `4px` cards, `0` on editor/tab surfaces.
- Spacing: 8px grid. Panels: activity bar `48`, sidebar `260` (resizable 200–360), status bar `26`, tabs `36`.
- Type: Inter UI `13px/1.5` base (IDE), `12px` status bar, JetBrains Mono for code, `Ln/Col`, version, and all figure labels. Tabular numerals in the timer.
- Noise overlay `3%`, radial glow behind decorations, vignette `2%`.
- Motion: `140ms cubic-bezier(.2,.8,.2,1)`. Mascot breathe `4s`, fireflies `8–14s`, rain `20s linear`. Everything collapses to static under `prefers-reduced-motion: reduce`.

---

## 5. Screens

### 5.1 Landing `/`
Sections in order: sticky nav (`Frogdev` wordmark = frog glyph + wordmark · Features · Pricing · Changelog · `Beta` pill · `Open editor →`) → hero → 8 feature cards → cozy section → pricing → footer.

- **Hero:** eyebrow `Web IDE untuk web design`. H1 `Ngoding yang terasa lebih tenang.` Sub: `Editor, pratinjau, terminal, dan radio lo-fi dalam satu tab. Tanpa instalasi.` Two CTAs: `Mulai gratis` (→ dashboard) + `Lihat paket` (→ pricing). Below: the workspace rendered inside `WindowFrame` (fake browser chrome, 1px border, subtle glow).
- **Feature grid:** 4×2 cards, each with a small custom SVG diagram (use the proposal's figure language: monospace label + 1px green frame). Dedicated Tools, Froggy, Frogstare, Lillypad, Pond, Frog-Fi, Pomodoro, Theme & Decoration.
- **Cozy section:** split layout — left: `Cozy worker, better work.` + one paragraph on burnout, with two inline stat figures from the proposal (`83%` SlumberData-style citation line, `32,4%` remote). Right: frog mascot on a lily pad with fireflies, animated.
- **Pricing:** 3 cards (Free / Pro / Studio), monthly↔yearly toggle that actually recalculates and shows `hemat 2 bulan`.
- **Footer:** columns Product / Company / Legal, real links (`Changelog`, `Status`, `Privacy`, `Terms`, `Fer@frog.dev`, `Bandung, Indonesia`), `© 2026 Frogdev`.

### 5.2 Dashboard `/work`
- Header: `Selamat malam, Ferdinando` (time-aware) + `Beta` pill + `New project`.
- `New project` modal: framework picker (React / Vue / Svelte / Meteor) with radio cards → creates a project client-side, navigates to workspace, toast `Proyek baru dibuat · React`.
- Project grid: 5 cards — name, framework badge, gradient thumbnail generated from name hash, `diedit 2 jam lalu`, hover reveals `Open` + `⋯` menu (Rename / Duplicate / Delete — all working on client state).
- Right rail: storage meter `214 MB / 200 MB` (over quota, amber, `Upgrade ke Pro` CTA), recent activity list with plausible filenames.
- Empty state if all projects deleted: frog shrugging + `Belum ada proyek. Mulai dari template.`

### 5.3 Workspace `/work/[slug]` — the screenshot
```
┌ 48 ┬──────── 260 ────────┬──────────── editor ────────────┬── preview ──┐
│    │ EXPLORER            │ tabs · breadcrumbs             │ device toggl │
│icons│  tree               │ code                           │ iframe      │
│    │ ── FROG-FI ──       │                                │             │
│    │  radio card         │                                │             │
├────┴─────────────────────┴────────────────────────────────┴─────────────┤
│ status bar: main · ⑂ · 2 problems · pomodoro 18:42 · ♪ · Ln 42, Col 8 …│
└─────────────────────────────────────────────────────────────────────────┘
```
- **Activity bar:** Explorer, Search, Frogstare, Theme, Settings — each switches the sidebar view; tooltips with `⌘` hints.
- **File tree:** real tree from `mock-files.ts`, folders expand/collapse, active file highlighted with aqua left rule, dirty dot on the edited file.
- **Tabs:** 3 open, closeable, dirty dot, `⌘W` closes, middle-click closes, closing a dirty tab asks `Simpan perubahan?` in a small inline confirm.
- **Editor:** CodeMirror with Everforest, line numbers, active-line highlight, bracket matching, `⌘S` saves (marks clean + toast `Tersimpan · baru saja`), file-specific language mode. Read-only files (e.g. `package.json`) show a lock hint in the status bar.
- **Breadcrumbs** above code: `src / components / Hero.tsx`.
- **Preview pane:** hardcoded designed landing page inside iframe `srcdoc` (so it always renders), device toggle `390 / 768 / 1280`, refresh button spins 400ms, popout opens `/preview/[slug]` in a new tab, error overlay state toggleable from the `⋯` menu.
- **Bottom panel:** tabs `Pond` / `Problems` / `Console`. Pond is a styled fake terminal with working `ls`, `cd`, `npm run dev`, `git status`, `clear`, `help`, and `command not found` for anything else. Problems lists 3 Frogstare findings, clicking one opens the file and scrolls to the line.
- **Froggy:** bottom-right of the editor, pixel frog, breathes, blinks every ~6s, occasional 1px hop on save. Speech bubble appears on: first save, build-success simulation, pomodoro break start, and first visit. Max 320px, dismisses in 6s, never overlaps code (sits in the editor's bottom gutter).
- **Decorations:** fireflies drift behind the code (z-index below text, above bg), lily pads bottom-left, rain optional. All toggleable, all washed out enough to read code over.

### 5.4 Settings modal (from activity bar or `⌘,`)
Tabs: **Appearance** (theme picker with 4 live-preview swatches, decoration toggles + intensity slider, preset save/apply/delete) · **Audio** (station select, volume, "pause when unfocused") · **Froggy** (presence, frequency, quiet hours, mute) · **Pomodoro** (25/5/15/4 defaults, auto-start, sound) · **AI** (master switch **OFF** by default, provider select, key field labelled `Disimpan di browser ini. Tidak dikirim ke server kami.`, `Test connection` → simulated success/failure) · **Account** (plan, storage, `Kelola langganan` → pricing, sign out).

### 5.5 Command palette `⌘K`
Fuzzy list: navigation, "New project", theme switch, toggle decorations, play/pause Frog-Fi, start pomodoro, open settings, "About Frogdev". Arrow keys, enter, esc. Groups with monospace labels.

### 5.6 Secondary
`/pricing` (prose version of the cards + FAQ) · `/changelog` (3 releases, `v0.9.4` current, matching the status-bar version) · `/privacy` + `/terms` (real, specific copy — local storage, no training on user code, BYO API keys, no data sale) · `404` (lost frog).

---

## 6. Frog-Fi: audio implementation

```ts
// lib/youtube.ts
export const STATIONS = [
  { id: 'lofi-girl',  name: 'Lofi beat for coding',  videoId: 'jfKfPfyJRdk' },
  { id: 'synthwave',  name: 'Night drive',           videoId: '<verify at build>' },
]
```
1. Load `https://www.youtube.com/iframe_api` once, lazily — only when the radio card mounts.
2. Create the player hidden-but-sized inside the card (`controls: 0`, `modestbranding: 1`, `rel: 0`, `playsinline: 1`, `autoplay: 0`).
3. Custom UI drives it: `playVideo` / `pauseVideo` / `setVolume(0–100)` / `mute`.
4. Poster overlay (frog on a lily pad, our own art) covers the iframe until first play, then fades to reveal the stream. This turns the browser autoplay restriction into a deliberate "settle in" moment.
5. `onError` / network failure → state `offline`: card shows `Siaran sedang offline` and plays `public/audio/fallback-loop.mp3` on loop. The play button never goes dead.
6. Volume + station + play state persisted; restored paused (never autoplay on reload).
7. Doc title appends `♪` while playing, so it's visible in a browser tab strip.

**ToS guardrails:** player stays visible at real size inside the card; no CSS trickery to hide it; no downloading/stream-ripping; official channel only.

---

## 7. Mascot & decorations

**Frog SVG** — 24×24 pixel grid, `shape-rendering="crispEdges"`, palette: body `--green`, belly `--fg` at 90%, cheeks `--orange`, eyes `--bg-dim`, highlight white at 60%.
Parts as separate `<g>`: `head`, `eye-l`, `eye-r`, `lid-l`, `lid-r`, `cheek-l`, `cheek-r`, `brow`.
- `breathe`: `translateY(0 → -1px)` 4s ease-in-out infinite.
- `blink`: lids `scaleY(0 → 1)` 120ms, triggered by a 6s ± 2s random interval.
- `hop`: 240ms, on save (throttled to once per 10s).
- `sleep`: at pomodoro break, eyes close, bubble shows `Regangkan badan dulu.`
- Static fallback under reduced motion (no blink loop, no hop).

**Decorations** — one `<canvas>`-free CSS layer, `pointer-events: none`, `aria-hidden`:
- `fireflies`: 14 absolutely-positioned 2px dots, `--yellow` at 60%, blur 1px, 8–14s drift + 3s glow pulse.
- `lily`: 3 lily-pad SVGs bottom-left, 1px stroke, `--green` at 25%, 12s bob.
- `rain`: repeating-linear-gradient of 1px lines, 20s linear scroll, 8% opacity.
- Intensity slider 0–100 maps to opacity/count. `0` = `display:none` (perf).

---

## 8. "Feels real" checklist (non-negotiable)

- [ ] No lorem ipsum. Every string is product copy, Indonesian on marketing / English in-app.
- [ ] No visible `TODO`, `placeholder`, `demo`, `mock`, `coming soon` — instead `Studio opens Q1`, `Beta`, `Waitlist`.
- [ ] Every dead control produces a specific in-world toast, never nothing.
- [ ] Status bar always shows plausible state: branch, `Ln/Col`, encoding, language, version, health dot.
- [ ] Timestamps are relative and plausible (`2 jam lalu`, `kemarin`).
- [ ] Focus rings on everything (a11y + looks engineered), `:focus-visible` in aqua.
- [ ] Real `title`/`aria-label` on every icon button.
- [ ] Favicon + OG image + `<title>` per route (`Hero.tsx — Frogdev`).
- [ ] Reduced-motion and light/dark both look finished, not afterthoughts.
- [ ] Zero console errors or warnings in the deployed build.

---

## 9. Build order

**Phase 0 — skeleton (≈ half day)**
`create-next-app`, fonts, `globals.css` tokens, ThemeProvider + no-FOUC script, `ui/` primitives, layout, nav/footer, noise + scrollbar styling. Verify both themes + reduced motion.

**Phase 1 — shell + editor (1 day)**
`/work/[slug]`: activity bar, sidebar, file tree, tabs, CodeMirror + Everforest theme, status bar, resizable split, breadcrumbs. State in zustand. `⌘S`, `⌘W`, `⌘K`.

**Phase 2 — cozy layer (1 day)**
Frog-Fi card + YouTube + fallback, mascot + speech bubble, decorations + intensity, pomodoro in status bar + notifications + chime (WebAudio, no asset), Frogstare panel with jump-to-line, Pond terminal with canned commands.

**Phase 3 — surfaces (1 day)**
Landing (all sections), dashboard + new-project modal + project CRUD on client state, settings modal (6 tabs), command palette, pricing, changelog, privacy, terms, 404, OG image.

**Phase 4 — polish + ship (half day)**
Copy pass, empty/loading/error states, keyboard sweep, light-theme pass, mobile fallback screen (`Frogdev butuh layar lebih lebar`), Lighthouse ≥ 90, `vercel --prod`, verify stream + fallback on the live URL.

---

## 10. Acceptance criteria

1. Deployed URL loads in < 2s on a cold cache; no console errors.
2. From the landing page, a stranger can reach a working editor in ≤ 2 clicks and every button they press does something visible.
3. Radio plays real Lofi Girl audio via the card; killing the network mid-play degrades to the fallback loop instead of silence-with-dead-button.
4. All 4 themes + all 3 decorations + 3 device widths switch live without reload.
5. A 1440×900 screenshot of `/work/[slug]` is indistinguishable from a real IDE product.
6. Nothing on the site says "assignment", "mockup", "demo", or "coming soon".
