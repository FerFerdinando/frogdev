import Link from "next/link";
import { FrogMascot } from "@/components/mascot/FrogMascot";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/marketing/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-canvas px-5">
      <div className="flex max-w-[420px] flex-col items-center text-center">
        <Logo showWordmark={false} size={40} />
        <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-faint">
          404 · halaman tidak ditemukan
        </p>
        <h1 className="mt-2 text-[24px] font-semibold tracking-[-0.01em] text-ink">
          Kataknya lompat ke kolam lain.
        </h1>
        <p className="mt-2 text-[13px] leading-6 text-ink-muted">
          Alamat ini tidak ada, atau berkasnya sudah dipindahkan. Coba kembali ke ruang kerja.
        </p>
        <div className="mt-6 flex items-center gap-2">
          <ButtonLink href="/work" variant="primary" size="md">
            Buka ruang kerja
          </ButtonLink>
          <Link
            href="/"
            className="rounded-[2px] px-3 py-2 text-[13px] text-ink-muted transition-colors hover:bg-raised hover:text-ink"
          >
            Beranda
          </Link>
        </div>
        <FrogMascot size={36} mood="sleep" className="mt-8 opacity-60" />
      </div>
    </main>
  );
}
