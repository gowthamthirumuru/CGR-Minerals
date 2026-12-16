import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSET_MANIFEST } from "@/data/assets";
import { FadeRise, MaskedReveal } from "@/components/motion/MaskedReveal";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";

const PACKAGING_FORMATS = [
  {
    index: "01",
    metric: "25–40 MT",
    title: "Loose Bulk Tippers",
    detail: "Direct mine-head dispatch for crushers and grinding mills.",
  },
  {
    index: "02",
    metric: "1 / 1.25 MT",
    title: "FIBC Jumbo Bags",
    detail: "Moisture-shielded woven bags with heavy crane lifting loops.",
  },
  {
    index: "03",
    metric: "25 / 50 kg",
    title: "Multi-Wall HDPE Sacks",
    detail: "Liner-sealed palletized bags for fine micronized powder lines.",
  },
];

export function LogisticsDispatchBand() {
  return (
    <section className="border-t border-[rgba(218,228,245,0.1)] bg-[#050A14] py-12 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Clean Editorial + Hairline Packaging Ledger */}
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              Direct Mine-to-Plant Dispatch
            </span>

            <MaskedReveal className="mt-2.5 md:mt-3">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
                Unbroken tonnage,{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  mine to hopper.
                </span>
              </h2>
            </MaskedReveal>

            <FadeRise delay={0.08}>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA9BE] md:text-base">
                Every shipment leaves our AP &amp; TG dispatch hub weighbridge-verified
                with batch assay documentation—packaged to match your plant intake.
              </p>

              <div className="mt-6 divide-y divide-[rgba(218,228,245,0.1)] border-y border-[rgba(218,228,245,0.1)] md:mt-8">
                {PACKAGING_FORMATS.map((fmt) => (
                  <div
                    key={fmt.index}
                    className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] font-semibold text-[#DF8448]">
                        {fmt.index}
                      </span>
                      <div>
                        <div className="font-display text-base font-semibold text-[#F2F4F8]">
                          {fmt.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[#9CA9BE]">
                          {fmt.detail}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 pl-7 font-mono text-sm font-semibold text-[#F5AE7C] sm:pl-0">
                      {fmt.metric}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 md:mt-8">
                <Link
                  href="/quote"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#DF8448] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Schedule Dispatch &amp; Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </FadeRise>
          </div>

          {/* Right: Clean Framed Dispatch Photo */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] p-2">
              <ParallaxFrame className="aspect-[16/11] w-full">
                <Image
                  src={ASSET_MANIFEST.logisticsDispatch.src}
                  alt={ASSET_MANIFEST.logisticsDispatch.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050A14]/60 via-transparent to-transparent" />
              </ParallaxFrame>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                <span>Palletized FIBC &amp; Fleet Loading</span>
                <span className="text-[#DF8448]">AP &amp; TG Dispatch Hub</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
