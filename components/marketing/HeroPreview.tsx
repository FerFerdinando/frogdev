import { FrogMascot } from "@/components/mascot/FrogMascot";

function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="w-6 shrink-0 select-none text-right text-[11px] tabular-nums text-ink-faint/70">
        {n}
      </span>
      <span className="whitespace-pre text-[12.5px] leading-[1.75]">{children}</span>
    </div>
  );
}

const k = "text-lilac";
const s = "text-accent";
const f = "text-info";
const p = "text-ink-muted";
const c = "text-ink-faint";

export function HeroPreview() {
  return (
    <div className="relative">
      {/* soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-16 -top-10 bottom-0 -z-10 opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 20%, color-mix(in oklab, var(--aqua) 12%, transparent), transparent 70%)",
        }}
      />

      <div className="relative overflow-hidden rounded-[4px] border border-line-strong bg-panel shadow-2xl">
        {/* title bar */}
        <div className="flex h-8 items-center gap-2 border-b border-line bg-sunken px-3">
          <span className="size-[7px] rounded-[1px] bg-danger/70" />
          <span className="size-[7px] rounded-[1px] bg-warn/70" />
          <span className="size-[7px] rounded-[1px] bg-accent/70" />
          <span className="mx-auto font-mono text-[10.5px] text-ink-faint">
            frogdev — portfolio-2026 — Hero.tsx
          </span>
          <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent sm:flex">
            <span className="size-1.5 rounded-full bg-accent" />
            live
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[168px_1fr_212px]">
          {/* explorer */}
          <div className="hidden flex-col border-r border-line bg-panel lg:flex">
            <p className="px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
              Explorer
            </p>
            <ul className="px-2 pb-3 font-mono text-[11.5px] leading-6 text-ink-muted">
              <li className="text-ink-dim">▾ src</li>
              <li className="pl-3 text-accent">Hero.tsx</li>
              <li className="pl-3">Frog.tsx</li>
              <li className="pl-3">theme.css</li>
              <li>▸ public</li>
              <li>package.json</li>
            </ul>
            <div className="mt-auto border-t border-line px-3 py-2">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
                Frog-Fi
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-[1px] bg-accent/15 text-accent">
                  ♪
                </span>
                <span className="truncate text-[11px] text-ink-dim">Lofi beat for coding</span>
              </div>
            </div>
          </div>

          {/* code */}
          <div className="relative min-h-[300px] px-3 py-3">
            <div className="mb-2 flex items-center gap-2 border-b border-line pb-2">
              <span className="border-b border-accent-soft px-1 pb-1 font-mono text-[11px] text-ink">
                Hero.tsx
              </span>
              <span className="px-1 pb-1 font-mono text-[11px] text-ink-faint">Frog.tsx</span>
              <span className="ml-auto font-mono text-[10px] text-ink-faint">⌘K</span>
            </div>

            <Line n={1}>
              <span className={k}>import</span> <span className={p}>{"{ "}</span>
              <span className={f}>useState</span>
              <span className={p}>{" }"}</span> <span className={k}>from</span>{" "}
              <span className={s}>&quot;react&quot;</span>
              <span className={p}>;</span>
            </Line>
            <Line n={2}> </Line>
            <Line n={3}>
              <span className={k}>const</span> <span className={p}>theme =</span>{" "}
              <span className={s}>&quot;everforest&quot;</span>
              <span className={p}>;</span>
            </Line>
            <Line n={4}> </Line>
            <Line n={5}>
              <span className={k}>export function</span> <span className={f}>Hero</span>
              <span className={p}>{"() {"}</span>
            </Line>
            <Line n={6}>
              {"  "}
              <span className={k}>const</span> <span className={p}>[</span>cozy
              <span className={p}>, setCozy] =</span> <span className={f}>useState</span>
              <span className={p}>(</span>
              <span className={s}>true</span>
              <span className={p}>);</span>
            </Line>
            <Line n={7}> </Line>
            <Line n={8}>
              {"  "}
              <span className={k}>return</span> <span className={p}>(</span>
            </Line>
            <Line n={9}>
              {"    "}
              <span className={p}>{"<"}</span>
              <span className="text-aqua">section</span>{" "}
              <span className={f}>className</span>
              <span className={p}>=</span>
              <span className={s}>&quot;hero&quot;</span>
              <span className={p}>{">"}</span>
            </Line>
            <Line n={10}>
              {"      "}
              <span className={p}>{"<"}</span>
              <span className="text-aqua">h1</span>
              <span className={p}>{">"}</span>Ngoding yang tenang
              <span className={p}>{"</"}</span>
              <span className="text-aqua">h1</span>
              <span className={p}>{">"}</span>
            </Line>
            <Line n={11}>
              {"      "}
              <span className={p}>{"<"}</span>
              <span className="text-aqua">Frog</span> <span className={f}>mood</span>
              <span className={p}>=</span>
              <span className={p}>{"{"}</span>cozy ? <span className={s}>&quot;idle&quot;</span> :{" "}
              <span className={s}>&quot;happy&quot;</span>
              <span className={p}>{"}"}</span> <span className={p}>{"/>"}</span>
            </Line>
            <Line n={12}>
              {"    "}
              <span className={p}>{"</"}</span>
              <span className="text-aqua">section</span>
              <span className={p}>{">"}</span>
            </Line>
            <Line n={13}>
              {"  "}
              <span className={p}>);</span>
            </Line>
            <Line n={14}>
              <span className={p}>{"}"}</span>
            </Line>
            <Line n={15}> </Line>
            <Line n={16}>
              <span className={c}>{"// cozy worker, better work"}</span>
            </Line>
            <Line n={17}>
              <span className={k}>export default</span> <span className={p}>Hero;</span>
            </Line>
            <Line n={18}> </Line>

            <FrogMascot
              size={34}
              className="absolute bottom-3 right-3 opacity-90"
              title="Froggy"
            />
          </div>

          {/* preview */}
          <div className="hidden flex-col border-l border-line bg-sunken lg:flex">
            <div className="flex items-center justify-between border-b border-line px-2 py-1.5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint">
                Lillypad
              </span>
              <span className="font-mono text-[9.5px] text-ink-faint">1280</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-3.5">
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-6 rounded-[1px] bg-accent/70" />
                <div className="flex gap-1">
                  <div className="h-1.5 w-4 rounded-[1px] bg-ink/12" />
                  <div className="h-1.5 w-4 rounded-[1px] bg-ink/12" />
                  <div className="h-1.5 w-4 rounded-[1px] bg-ink/12" />
                </div>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-2.5 w-11/12 rounded-[1px] bg-ink/28" />
                <div className="h-2.5 w-7/12 rounded-[1px] bg-ink/18" />
              </div>
              <div className="h-1 w-3/4 rounded-[1px] bg-ink/10" />
              <div className="h-1 w-2/3 rounded-[1px] bg-ink/10" />
              <div className="mt-1 flex gap-1.5">
                <div className="h-5 w-16 rounded-[2px] bg-accent/85" />
                <div className="h-5 w-14 rounded-[2px] border border-line bg-ink/6" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-[2px] border border-line bg-panel/70 p-1.5">
                    <div className="h-1 w-6 rounded-[1px] bg-ink/20" />
                    <div className="mt-1 h-1 w-8 rounded-[1px] bg-ink/10" />
                  </div>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-2">
                <div className="h-1 w-10 rounded-[1px] bg-ink/12" />
                <div className="h-1 w-6 rounded-[1px] bg-ink/12" />
              </div>
            </div>
          </div>
        </div>

        {/* status bar */}
        <div className="flex h-6 items-center gap-3 border-t border-line bg-sunken px-3 font-mono text-[10px] text-ink-faint">
          <span className="text-ink-muted">main</span>
          <span>↑0 ↓0</span>
          <span className="text-warn">2 problems</span>
          <span className="ml-auto hidden sm:inline">24:00</span>
          <span>Ln 10, Col 22</span>
          <span>UTF-8</span>
          <span className="text-accent">●</span>
        </div>
      </div>
    </div>
  );
}
