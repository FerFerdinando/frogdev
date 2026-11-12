import { ArrowRight, Code } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroPreview } from "@/components/marketing/HeroPreview";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 0%, color-mix(in oklab, var(--green) 9%, transparent), transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-[1180px] px-5 pt-16 pb-12 text-center sm:pt-20">
        <p className="inline-flex items-center gap-2 rounded-[2px] border border-line bg-panel/70 px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-muted">
          <span className="size-1.5 animate-[pulse-ring_2.6s_ease-out_infinite] rounded-full bg-accent" />
          Web IDE untuk web design
        </p>

        <h1 className="mx-auto mt-5 max-w-[760px] text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
          Ngoding yang terasa <span className="text-accent">lebih tenang.</span>
        </h1>

        <p className="mx-auto mt-4 max-w-[560px] text-[14.5px] leading-7 text-ink-dim">
          Editor, pratinjau, terminal, dan radio lo-fi dalam satu tab. Tanpa instalasi,
          tanpa jendela yang mencuri fokus.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <ButtonLink href="/work" variant="primary" size="lg" className="group">
            Mulai gratis
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </ButtonLink>
          <ButtonLink href="/#harga" variant="secondary" size="lg">
            Lihat paket
          </ButtonLink>
          <a
            href="https://github.com/FerFerdinando/frogdev"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-[2px] px-3 text-[13px] text-ink-muted transition-colors hover:bg-raised hover:text-ink"
          >
            <Code className="size-4" strokeWidth={1.75} />
            Kode
          </a>
        </div>

        <p className="mt-5 font-mono text-[11px] tracking-wide text-ink-faint">
          Gratis untuk mulai · Tanpa kartu kredit · Proyek tersimpan di perangkatmu
        </p>
      </div>

      <div className="mx-auto max-w-[1080px] px-5 pb-20">
        <HeroPreview />
      </div>
    </section>
  );
}
