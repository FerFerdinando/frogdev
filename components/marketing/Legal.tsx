import type { ReactNode } from "react";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-14">
        <p className="mono-label">{eyebrow}</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-ink">{title}</h1>
        <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint">
          diperbarui {updated}
        </p>
        <p className="mt-5 text-[13.5px] leading-7 text-ink-dim">{intro}</p>
        <div className="mt-8 space-y-7">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[14px] font-medium text-ink">{title}</h2>
      <div className="mt-2 space-y-2 text-[13px] leading-6 text-ink-muted">{children}</div>
    </section>
  );
}
