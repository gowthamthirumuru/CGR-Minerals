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
    <section className="border-t border-[rgba(218,228,245,0.1)] bg-[#050A14] py-20 text-[#F2F4F8] md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Open-Canvas Asymmetric Editorial Split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8723B]">
              <span className="h-px w-6 bg-[#C8723B]" />
              <span>Captive Deposit • AP &amp; TG</span>
            </div>

            <MaskedReveal className="mt-4">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
                High-alumina Sericite,{" "}
                <span className="font-serif font-normal italic text-[#D4C5A9]">
                  direct from the vein.
                </span>
              </h2>
            </MaskedReveal>

            <FadeRise delay={0.08}>
              <p className="mt-6 text-base leading-relaxed text-[#9CA9BE]">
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

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#C8723B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#D9844E]"
                >
                  <span>Mine Heritage &amp; Process</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="border-b border-[rgba(212,197,169,0.45)] pb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#D4C5A9] transition-colors hover:border-[#F2F4F8] hover:text-[#F2F4F8]"
                >
                  View All 4 Grades →
                </Link>
              </div>
            </FadeRise>
          </div>

          {/* Wide Framed Quarry Photograph */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] p-2">
              <ParallaxFrame className="aspect-[16/10] w-full">
                <Image
                  src={ASSET_MANIFEST.quarry.src}
                  alt={ASSET_MANIFEST.quarry.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A14]/60 via-transparent to-transparent" />
              </ParallaxFrame>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                <span>Open-Pit Bench Extraction • {COMPANY.operatingEntity}</span>
                <span className="text-[#D4C5A9]">KAl₂(AlSi₃O₁₀)(OH)₂</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Hairline Spec Ribbon (Replaces 8-box grid) */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[rgba(218,228,245,0.1)] border-y border-[rgba(218,228,245,0.1)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {KEY_BENCHMARKS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 sm:px-6 ${idx === 0 ? "sm:pl-0" : ""} ${
                idx === KEY_BENCHMARKS.length - 1 ? "sm:pr-0" : ""
              }`}
            >
              <div className="font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#D4C5A9]">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C7A91]">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
