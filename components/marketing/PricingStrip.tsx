"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/store";

type Tier = {
  id: string;
  name: string;
  price: string;
  unit: string;
  note: string;
  cta: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
  highlight?: boolean;
  features: string[];
  muted?: string[];
};

const tiers: Tier[] = [
  {
    id: "free",
    name: "Free",
    price: "Rp 0",
    unit: "selamanya",
    note: "Untuk mencoba alur kerja baru.",
    cta: "Mulai gratis",
    href: "/work",
    variant: "secondary",
    features: [
      "3 proyek aktif",
      "Penyimpanan 200 MB",
      "Froggy mode motivator",
      "Pomodoro Timer",
      "2 stasiun Frog-Fi",
      "Tema dasar",
    ],
    muted: ["Frogdev Sync"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "Rp 59.000",
    unit: "per bulan",
    note: "Untuk freelancer dan pekerja dari rumah.",
    cta: "Coba 14 hari",
    href: "/work",
    variant: "primary",
    highlight: true,
    features: [
      "Proyek tanpa batas",
      "Penyimpanan 10 GB + Frogdev Sync",
      "AI lewat API milikmu, mode agentic",
      "Seluruh stasiun Frog-Fi",
      "Katalog tema dan dekorasi penuh",
      "Dukungan 24 jam",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    price: "Segera",
    unit: "2027",
    note: "Untuk tim kecil dan agensi.",
    cta: "Masuk daftar tunggu",
    href: "#",
    variant: "ghost",
    features: ["Kolaborasi tim", "Tagihan terpusat", "Pengaturan akses", "SSO"],
  },
];

export function PricingStrip() {
  const [yearly, setYearly] = useState(false);
  const toast = useApp((s) => s.toast);

  return (
    <section id="harga" className="border-t border-line">
      <div className="mx-auto max-w-[1180px] px-5 py-16">
        <div className="text-center">
          <p className="mono-label">Harga</p>
          <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.01em] text-ink">
            Satu langganan, tanpa kejutan.
          </h2>
          <p className="mx-auto mt-2 max-w-[440px] text-[13px] leading-6 text-ink-muted">
            Harga dalam Rupiah. Batalkan kapan saja, proyek tetap bisa diekspor.
          </p>

          <div className="mt-5 inline-flex items-center gap-1 rounded-[2px] border border-line bg-panel p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-[1px] px-2.5 py-1 text-[12px] transition-colors",
                !yearly ? "bg-raised text-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "flex items-center gap-1.5 rounded-[1px] px-2.5 py-1 text-[12px] transition-colors",
                yearly ? "bg-raised text-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              Tahunan
              <span className="rounded-[1px] bg-accent/15 px-1 font-mono text-[9.5px] uppercase tracking-wider text-accent">
                -17%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {tiers.map((tier) => {
            const isPro = tier.id === "pro";
            return (
              <div
                key={tier.id}
                className={cn(
                  "relative flex flex-col rounded-[4px] border bg-panel p-5",
                  tier.highlight ? "border-accent/45" : "border-line",
                )}
              >
                {tier.highlight && (
                  <span className="absolute -top-2.5 left-4 rounded-[2px] border border-accent/40 bg-canvas px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
                    paling dipilih
                  </span>
                )}

                <div className="flex items-baseline justify-between">
                  <h3 className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink-dim">
                    {tier.name}
                  </h3>
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-[26px] font-semibold tracking-tight text-ink">
                    {isPro && yearly ? "Rp 590.000" : tier.price}
                  </span>
                  <span className="text-[11.5px] text-ink-muted">
                    {isPro && yearly ? "per tahun" : tier.unit}
                  </span>
                </div>
                <p className="mt-1 h-9 text-[12px] leading-5 text-ink-muted">
                  {isPro && yearly ? "Setara Rp 49.166 per bulan." : tier.note}
                </p>

                <ButtonLink
                  href={tier.href}
                  variant={tier.variant}
                  size="md"
                  className="mt-2 w-full"
                  onClick={(event) => {
                    if (tier.id === "studio") {
                      event.preventDefault();
                      toast({
                        title: "Daftar tunggu Studio",
                        description: "Kami kabari lewat email saat kolaborasi tim dibuka.",
                        tone: "success",
                      });
                    }
                  }}
                >
                  {tier.cta}
                </ButtonLink>

                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-[12.5px] leading-5 text-ink-dim">
                      <Check className="mt-[3px] size-3.5 shrink-0 text-accent" strokeWidth={2.25} />
                      {feature}
                    </li>
                  ))}
                  {tier.muted?.map((feature) => (
                    <li key={feature} className="flex gap-2 text-[12.5px] leading-5 text-ink-faint">
                      <Minus className="mt-[3px] size-3.5 shrink-0" strokeWidth={2} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-center font-mono text-[10.5px] tracking-wide text-ink-faint">
          Pembayaran lewat gateway lokal · e-wallet, VA, dan kartu
        </p>
      </div>
    </section>
  );
}
