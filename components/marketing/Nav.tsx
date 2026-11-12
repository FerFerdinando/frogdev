import Link from "next/link";
import { Logo, BetaPill } from "@/components/marketing/Logo";
import { ThemeMenu } from "@/components/theme/ThemeMenu";
import { ButtonLink } from "@/components/ui/Button";

const links = [
  { href: "/#fitur", label: "Fitur" },
  { href: "/#harga", label: "Harga" },
  { href: "/changelog", label: "Changelog" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-[8000] border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center gap-3 px-5">
        <Logo />
        <BetaPill className="mt-[1px]" />

        <nav className="ml-5 hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-[2px] px-2 py-1.5 text-[13px] text-ink-dim transition-colors hover:bg-raised hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeMenu />
          <ButtonLink href="/work" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Masuk
          </ButtonLink>
          <ButtonLink href="/work" variant="primary" size="sm">
            Mulai gratis
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
