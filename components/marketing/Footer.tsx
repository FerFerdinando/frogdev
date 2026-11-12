import Link from "next/link";
import { FrogMascot } from "@/components/mascot/FrogMascot";
import { Logo } from "@/components/marketing/Logo";

const columns = [
  {
    title: "Produk",
    links: [
      { label: "Fitur", href: "/#fitur" },
      { label: "Harga", href: "/#harga" },
      { label: "Changelog", href: "/changelog" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Perusahaan",
    links: [
      { label: "Tentang", href: "/about" },
      { label: "Devlog", href: "/changelog" },
      { label: "Komunitas", href: "/about#tim" },
      { label: "Kontak", href: "mailto:Fer@frog.dev" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Ketentuan layanan", href: "/terms" },
      { label: "Privasi", href: "/privacy" },
      { label: "Lisensi", href: "/licenses" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-sunken/60">
      <div className="mx-auto max-w-[1180px] px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-[260px] text-[12.5px] leading-6 text-ink-muted">
              Web IDE yang membuat ngoding terasa lebih tenang. Dibuat di Bandung,
              berjalan di browser.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-[2px] border border-line bg-panel px-2.5 py-2">
              <FrogMascot size={20} />
              <p className="font-mono text-[10.5px] leading-4 text-ink-faint">
                cozy worker, better work
              </p>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                {column.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12.5px] text-ink-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 font-mono text-[10.5px] text-ink-faint">
          <span>© 2026 Frogdev</span>
          <span className="hidden sm:inline">Bandung, Indonesia</span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-accent" />
            Semua sistem normal
          </span>
          <span>v0.9.4</span>
        </div>
      </div>
    </footer>
  );
}
