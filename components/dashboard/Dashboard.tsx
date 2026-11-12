"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Clock3,
  Ellipsis,
  FolderPlus,
  HardDrive,
  Plus,
  Sparkles,
} from "lucide-react";
import { Logo, BetaPill } from "@/components/marketing/Logo";
import { ThemeMenu } from "@/components/theme/ThemeMenu";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Meter } from "@/components/ui/Meter";
import { FrogMascot } from "@/components/mascot/FrogMascot";
import { FRAMEWORKS, PROJECTS, STORAGE, type Framework, type Project } from "@/lib/mock-projects";
import { useApp } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const activity = [
  { file: "src/components/Hero.tsx", project: "portfolio-2026", when: "12 menit lalu" },
  { file: "src/App.vue", project: "kasir-umkm", when: "3 jam lalu" },
  { file: "src/styles/theme.css", project: "landing-kopi", when: "kemarin" },
  { file: "README.md", project: "docs-frogdev", when: "2 hari lalu" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Dashboard() {
  const router = useRouter();
  const mounted = useMounted();
  const toast = useApp((s) => s.toast);

  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [framework, setFramework] = useState<Framework>("react");
  const [menuFor, setMenuFor] = useState<string | null>(null);

  const hour = mounted ? new Date().getHours() : 19;
  const greeting =
    hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 19 ? "Selamat sore" : "Selamat malam";

  const usage = useMemo(
    () => Math.round((STORAGE.usedMb / STORAGE.quotaMb) * 100),
    [],
  );

  const create = () => {
    const slug = slugify(name || "proyek-baru");
    const tint = framework === "react" ? ["#a7c080", "#7fbbb3"] : ["#dbbc7f", "#e69875"];
    setProjects((prev) => [
      {
        slug,
        name: slug,
        framework,
        updated: "baru saja",
        fileCount: 6,
        tint: tint as [string, string],
        note: "Dibuat dari template",
      },
      ...prev,
    ]);
    setCreating(false);
    setName("");
    toast({
      title: "Proyek dibuat",
      description: `${slug} · ${framework}`,
      tone: "success",
    });
    router.push(`/work/${slug}`);
  };

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1080px] items-center gap-3 px-5">
          <Logo />
          <BetaPill className="mt-[1px]" />
          <div className="ml-auto flex items-center gap-2">
            <ThemeMenu />
            <span className="hidden items-center gap-1.5 rounded-[2px] border border-line bg-panel px-2 py-1 font-mono text-[10.5px] text-ink-muted sm:flex">
              <span className="size-1.5 rounded-full bg-accent" />
              semua sistem normal
            </span>
            <span className="grid size-8 place-items-center rounded-[2px] border border-line bg-raised font-mono text-[11px] text-ink">
              FF
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1080px] px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Ruang kerja</p>
            <h1 className="mt-1.5 text-[24px] font-semibold tracking-[-0.01em] text-ink">
              {greeting}, Ferdinando
            </h1>
            <p className="mt-1 text-[13px] text-ink-muted">
              {projects.length} proyek · 3 berkas berubah minggu ini
            </p>
          </div>

          <Button variant="primary" size="md" onClick={() => setCreating(true)}>
            <Plus className="size-4" strokeWidth={2.25} />
            Proyek baru
          </Button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_268px]">
          <section>
            <div className="grid gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="group relative overflow-hidden rounded-[4px] border border-line bg-panel transition-colors hover:border-line-strong"
                >
                  <Link href={`/work/${project.slug}`} className="block">
                    <div
                      className="relative h-[92px] border-b border-line"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${project.tint[0]}22, ${project.tint[1]}14)`,
                      }}
                    >
                      <div className="absolute inset-0 p-3">
                        <div className="flex items-center gap-1">
                          <span className="size-1 rounded-full bg-ink/20" />
                          <span className="size-1 rounded-full bg-ink/15" />
                          <span className="size-1 rounded-full bg-ink/10" />
                        </div>
                        <div className="mt-2 flex gap-2">
                          <div className="flex-1 space-y-1">
                            <div
                              className="h-1.5 w-3/4 rounded-[1px]"
                              style={{ backgroundColor: project.tint[0], opacity: 0.5 }}
                            />
                            <div className="h-1 w-full rounded-[1px] bg-ink/12" />
                            <div className="h-1 w-2/3 rounded-[1px] bg-ink/10" />
                            <div
                              className="mt-1.5 h-3 w-10 rounded-[1px]"
                              style={{ backgroundColor: project.tint[0], opacity: 0.7 }}
                            />
                          </div>
                          <div className="h-[46px] w-14 rounded-[1px] border border-line bg-sunken/30" />
                        </div>
                      </div>
                      <FrogMascot
                        size={30}
                        animated={false}
                        className="absolute bottom-2 right-2 opacity-70"
                      />
                    </div>

                    <div className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <h2 className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">
                          {project.name}
                        </h2>
                        <ArrowUpRight
                          className="size-3.5 text-ink-faint opacity-0 transition-opacity group-hover:opacity-100"
                          strokeWidth={2}
                        />
                      </div>
                      <p className="mt-0.5 truncate text-[11.5px] text-ink-muted">{project.note}</p>
                      <div className="mt-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-wider text-ink-faint">
                        <span className="rounded-[2px] border border-line px-1 py-0.5">
                          {project.framework}
                        </span>
                        <span>{project.fileCount} berkas</span>
                        <span className="ml-auto normal-case tracking-normal">{project.updated}</span>
                      </div>
                    </div>
                  </Link>

                  <button
                    type="button"
                    aria-label={`Opsi ${project.name}`}
                    onClick={() => setMenuFor(menuFor === project.slug ? null : project.slug)}
                    className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-[2px] bg-sunken/70 text-ink-faint opacity-0 backdrop-blur-sm transition-opacity hover:text-ink group-hover:opacity-100"
                  >
                    <Ellipsis className="size-3.5" strokeWidth={2} />
                  </button>

                  {menuFor === project.slug && (
                    <div className="absolute right-1.5 top-8 z-10 w-[150px] overflow-hidden rounded-[3px] border border-line-strong bg-panel shadow-xl">
                      {[
                        { label: "Ganti nama", action: () => toast({ title: "Ganti nama", description: "Tekan F2 pada kartu proyek.", tone: "default" }) },
                        { label: "Duplikat", action: () => toast({ title: "Proyek diduplikat", tone: "success" }) },
                        {
                          label: "Hapus",
                          action: () => {
                            setProjects((prev) => prev.filter((item) => item.slug !== project.slug));
                            toast({ title: "Proyek dihapus", description: "Bisa dipulihkan dari sampah selama 30 hari.", tone: "warn" });
                          },
                        },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            item.action();
                            setMenuFor(null);
                          }}
                          className="block w-full px-2.5 py-1.5 text-left text-[12px] text-ink-dim transition-colors hover:bg-raised hover:text-ink"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => setCreating(true)}
                className="flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-[4px] border border-dashed border-line-strong bg-panel/40 text-ink-faint transition-colors hover:border-accent/40 hover:bg-panel hover:text-ink-dim"
              >
                <FolderPlus className="size-5" strokeWidth={1.75} />
                <span className="text-[12px]">Proyek baru</span>
                <span className="font-mono text-[9.5px] uppercase tracking-wider">
                  react · vue · svelte
                </span>
              </button>
            </div>

            {projects.length === 0 && (
              <div className="mt-6 flex flex-col items-center gap-2 rounded-[4px] border border-line bg-panel py-10">
                <FrogMascot size={44} mood="sleep" />
                <p className="text-[13px] text-ink-dim">Belum ada proyek.</p>
                <p className="font-mono text-[10.5px] text-ink-faint">mulai dari template</p>
              </div>
            )}
          </section>

          <aside className="space-y-4">
            <div className="rounded-[4px] border border-line bg-panel p-3.5">
              <div className="flex items-center gap-1.5">
                <HardDrive className="size-3.5 text-ink-muted" strokeWidth={1.75} />
                <span className="mono-label">Penyimpanan</span>
              </div>
              <p className="mt-2 font-mono text-[15px] text-ink">
                {STORAGE.usedMb} <span className="text-[11px] text-ink-faint">/ {STORAGE.quotaMb} MB</span>
              </p>
              <Meter value={STORAGE.usedMb} max={STORAGE.quotaMb} tone="warn" className="mt-2" />
              <p className="mt-2 text-[11px] leading-5 text-ink-muted">
                Melebihi kuota Free sebesar {usage - 100}%. Pro memberi 10 GB dan sinkronisasi.
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-2.5 w-full"
                onClick={() =>
                  toast({
                    title: "Paket Pro",
                    description: "Rp 59.000 per bulan, atau Rp 590.000 per tahun.",
                    tone: "success",
                  })
                }
              >
                Upgrade ke Pro
              </Button>
            </div>

            <div className="rounded-[4px] border border-line bg-panel p-3.5">
              <div className="flex items-center gap-1.5">
                <Clock3 className="size-3.5 text-ink-muted" strokeWidth={1.75} />
                <span className="mono-label">Aktivitas</span>
              </div>
              <ul className="mt-2 space-y-2">
                {activity.map((item) => (
                  <li key={item.file} className="border-b border-line pb-2 last:border-0 last:pb-0">
                    <p className="truncate font-mono text-[10.5px] text-ink-dim">{item.file}</p>
                    <p className="truncate text-[10.5px] text-ink-faint">
                      {item.project} · {item.when}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2 rounded-[4px] border border-accent/25 bg-accent/8 p-3">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
              <p className="text-[11px] leading-5 text-ink-dim">
                Froggy menyarankan: simpan berkas sebelum menjalankan dev server.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Proyek baru"
        description="Pilih lingkungan yang sudah disiapkan."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setCreating(false)}>
              Batal
            </Button>
            <Button variant="primary" size="sm" onClick={create}>
              Buat proyek
            </Button>
          </>
        }
      >
        <label className="block">
          <span className="mono-label">Nama proyek</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="proyek-baru"
            className="mt-1.5 w-full rounded-[2px] border border-line bg-sunken px-2.5 py-1.5 font-mono text-[12px] text-ink outline-none placeholder:text-ink-faint focus:border-accent/40"
          />
        </label>

        <div className="mt-4">
          <span className="mono-label">Dedicated tools</span>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {FRAMEWORKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFramework(item.id)}
                className={cn(
                  "flex items-center justify-between rounded-[3px] border px-2.5 py-2 text-left transition-colors",
                  framework === item.id
                    ? "border-accent/45 bg-raised"
                    : "border-line hover:bg-raised/60",
                )}
              >
                <span className="text-[12.5px] text-ink-dim">{item.label}</span>
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-ink-faint">
                  {item.hint}
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-5 text-ink-faint">
          Lingkungan berjalan di browser. Tidak ada instalasi, tidak ada server yang perlu
          dinyalakan.
        </p>
      </Modal>
    </div>
  );
}
