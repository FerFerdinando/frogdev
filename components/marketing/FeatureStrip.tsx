import { Bug, Music4, Palette, Timer } from "lucide-react";

const items = [
  {
    icon: Bug,
    title: "Frogstare",
    body: "Linter yang bicara manusia, bukan kode error. Temuan ringan, dekorasi kecil saat kode bersih.",
    tag: "checker",
  },
  {
    icon: Music4,
    title: "Frog-Fi",
    body: "Radio lo-fi yang menyala dari dalam editor. Satu klik, tanpa pindah tab.",
    tag: "audio",
  },
  {
    icon: Palette,
    title: "Theme & Decoration",
    body: "Everforest, teratai, kunang-kunang. Semua bisa dimatikan satu per satu.",
    tag: "tampilan",
  },
  {
    icon: Timer,
    title: "Pomodoro",
    body: "Sesi fokus dan jeda yang terjadwal, dengan pengingat halus dari Froggy.",
    tag: "ritme",
  },
];

export function FeatureStrip() {
  return (
    <section id="fitur" className="border-t border-line bg-panel/35">
      <div className="mx-auto max-w-[1180px] px-5 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mono-label">Yang membuat berbeda</p>
            <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.01em] text-ink">
              Empat hal kecil yang bikin betah.
            </h2>
          </div>
          <p className="max-w-[380px] text-[13px] leading-6 text-ink-muted">
            Bukan fitur yang menambah pekerjaan, tapi yang menemani pekerjaan. Semuanya
            bisa dimatikan.
          </p>
        </div>

        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="group relative overflow-hidden rounded-[4px] border border-line bg-panel p-4 transition-colors hover:border-line-strong hover:bg-raised/60"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center rounded-[2px] border border-line bg-sunken text-accent">
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-faint">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-[13.5px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-6 text-ink-muted">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
