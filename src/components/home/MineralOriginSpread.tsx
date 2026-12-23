import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";
import { FadeRise, MaskedReveal } from "@/components/motion/MaskedReveal";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";

const KEY_BENCHMARKS = [
  {
    value: COMPANY.reservesDisplay,
    label: "Proven Captive Reserves",
    detail: "AP & TG Mining Leases",
  },
  {
    value: "4 Fractions",
    label: "Calibrated Sizing",
    detail: "50 mm to 1250 Mesh",
  },
  {
    value: "27–32% Al₂O₃",
    label: "High-Alumina Purity",
    detail: "46–62% SiO₂ Framework",
  },
  {
    value: "1–2.5%",
    label: "Controlled Low Iron",
    detail: "Fe₂O₃ Vein Selection",
  },
];

export function MineralOriginSpread() {
  return (
    <section className="relative overflow-hidden border-t border-[rgba(218,228,245,0.1)] bg-[#050A14] py-12 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Open-Canvas Asymmetric Editorial Split */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              <span className="h-px w-6 bg-[#DF8448]" />
              <span>Captive Deposit • AP &amp; TG</span>
            </div>

            <MaskedReveal className="mt-3 md:mt-4">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
                High-alumina Sericite,{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  direct from the vein.
                </span>
              </h2>
            </MaskedReveal>

            <FadeRise delay={0.08}>
              <p className="mt-5 text-sm leading-relaxed text-[#9CA9BE] md:mt-6 md:text-base">
                {COMPANY.operatingEntity} mines directly from captive deposits in
                Andhra Pradesh &amp; Telangana (AP &amp; TG)—eliminating
                spot-market aggregators and guaranteeing single-source chemical
                consistency.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA9BE]">
                Selective vein isolation preserves silky lamellar platelets and
                low iron content across four calibrated commercial fractions,
                from primary 50 mm quarry lumps down to micronized powder.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#DF8448] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Mine Heritage &amp; Process</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-[40px] items-center justify-center border-b border-[rgba(223,132,72,0.5)] pb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#F5AE7C] transition-colors hover:border-[#F2F4F8] hover:text-[#F2F4F8] sm:justify-start"
                >
                  View All 4 Grades →
                </Link>
              </div>
            </FadeRise>
          </div>

          {/* Edge-Lit Architectural Quarry Aperture */}
          <div className="lg:col-span-7">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-lg bg-[radial-gradient(ellipse_70%_55%_at_75%_30%,rgba(223,132,72,0.16),rgba(16,40,84,0.08)_60%,transparent_85%)] blur-xl"
              />
              <div className="frame-brackets-dark relative overflow-hidden rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#081121] p-1.5 shadow-[0_24px_60px_rgba(2,6,14,0.65)] sm:p-2">
                <ParallaxFrame className="aspect-[16/10] w-full rounded-[2px]">
                  <Image
                    src={ASSET_MANIFEST.quarry.src}
                    alt={ASSET_MANIFEST.quarry.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A14]/35 via-transparent to-transparent" />
                </ParallaxFrame>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 2x2 Mobile / 4-Column Desktop Hairline Spec Ribbon */}
        <div className="mt-12 grid grid-cols-2 border-y border-[rgba(218,228,245,0.1)] md:mt-16 lg:grid-cols-4">
          {KEY_BENCHMARKS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`border-[rgba(218,228,245,0.1)] py-5 pr-4 lg:border-b-0 lg:py-6 ${
                idx < 2 ? "border-b" : ""
              } ${idx % 2 === 1 ? "border-l pl-4" : ""} ${
                idx > 0 ? "lg:border-l lg:px-6" : "lg:pr-6"
              } ${idx === KEY_BENCHMARKS.length - 1 ? "lg:pr-0" : ""}`}
            >
              <div className="font-display text-xl font-semibold tracking-tight text-[#F2F4F8] sm:text-2xl md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#F5AE7C] sm:mt-1.5 sm:text-sm">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6C7A91] sm:text-[11px] sm:tracking-[0.12em]">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
