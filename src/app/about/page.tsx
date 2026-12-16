import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Factory,
  FlaskConical,
  Layers,
  Mail,
  Mountain,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { PageHeroBanner } from "@/components/shared";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us & Captive Mines",
  description:
    "Learn about CGR Minerals, our 10 Lakh MT+ captive Sericite deposits in Andhra Pradesh & Telangana (AP & TG), and our direct mine-to-industry operations.",
};

const WHO_WE_ARE_PHOTOS = [
  {
    src: ASSET_MANIFEST.quarry.src,
    alt: ASSET_MANIFEST.quarry.alt,
    title: "Captive Quarry Face",
    caption: "Multi-bench mineral vein held cleanly across open-cast leases.",
  },
  {
    src: "/gallery/images/bnr-008-mineral-vein-cross-section.webp",
    alt: "Natural high-alumina Sericite vein specimen blocks",
    title: "Natural Sericite Specimens",
    caption:
      "High-alumina lamellar crystal planes and silky pearlescent luster.",
  },
  {
    src: ASSET_MANIFEST.logisticsDispatch.src,
    alt: ASSET_MANIFEST.logisticsDispatch.alt,
    title: "Stockyard & Dispatch",
    caption: "Direct dispatch via 25–40 MT tippers and 1 MT FIBC jumbo bags.",
  },
];

const KEY_FIGURES = [
  {
    icon: Mountain,
    number: "10 Lakh",
    unit: "MT+ Reserves",
    detail:
      "Contiguous captive Sericite veins in AP & TG ensuring steady multi-year supply and consistent grade continuity across every bulk shipment.",
  },
  {
    icon: ShieldCheck,
    number: "100%",
    unit: "Direct Origin",
    detail:
      "Single-source captive extraction with zero trader blending or third-party aggregation, protecting formulation purity at your plant.",
  },
  {
    icon: FlaskConical,
    number: "27–32%",
    unit: "Al₂O₃ Purity",
    detail:
      "Naturally high-alumina phyllosilicate combined with controlled low ferric oxide (1–2.5% Fe₂O₃) for high thermal stability.",
  },
  {
    icon: Layers,
    number: "4",
    unit: "Sizing Cuts",
    detail:
      "Mechanically calibrated across primary 50 mm rock lumps, 20 mm aggregates, 3–8 mm granules, and fine micronized Sericite powder.",
  },
  {
    icon: Factory,
    number: "8",
    unit: "Industries",
    detail:
      "Serving ceramics, paints & coatings, plastics, rubber, cosmetics, welding electrodes, wall putty, and refractory producers.",
  },
  {
    icon: Truck,
    number: "25–40 MT",
    unit: "/ FIBC Dispatch",
    detail:
      "Flexible transport in loose bulk tippers, heavy-duty palletized 1 MT FIBC jumbo bags, or moisture-lined 25/50 kg HDPE sacks.",
  },
];

const OPERATIONS_STAGES = [
  {
    step: "01",
    title: "In-Pit Geological Selection",
    detail:
      "Selective extraction isolates high-alumina phyllosilicate veins and avoids clay overburden.",
  },
  {
    step: "02",
    title: "Calibrated Sizing & Screening",
    detail:
      "Multi-stage jaw crushing and rotary screens deliver 50 mm, 20 mm, and 3–8 mm clean industrial splits.",
  },
  {
    step: "03",
    title: "Lot-Wise Laboratory Assay",
    detail:
      "Systematic XRF & wet lab verification aligned with GSI, LUCID (NABL), and NRDCS analytical benchmarks.",
  },
  {
    step: "04",
    title: "Direct Weighbridge Dispatch",
    detail:
      "Scheduled factory-gate dispatch with strict weighing calibration and moisture-lined FIBC jumbo bags.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Aerial Quarry Banner */}
      <PageHeroBanner
        imageSrc={ASSET_MANIFEST.headers.about}
        imageAlt="Panoramic twilight view across CGR Minerals stepped Sericite mine in AP & TG"
      />

      {/* Section 1: Who We Are (Widened + Accent Rule + Bold Lead Statement) */}
      <section className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <h2 className="border-b-2 border-[#DF8448] pb-3.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4F8] sm:pb-4 sm:text-3xl md:text-4xl">
            Who We Are
          </h2>

          <p className="mt-6 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-[#F2F4F8] sm:mt-8 sm:text-xl md:text-2xl">
            {COMPANY.operatingEntity} is a direct mining and mineral processing
            company supplying high-alumina natural Sericite ore and calibrated
            fractions from captive Indian deposits.
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9CA9BE] md:text-base">
            <p>
              Operating across Andhra Pradesh &amp; Telangana (AP &amp; TG),{" "}
              {COMPANY.operatingEntity} specializes in the extraction, primary
              crushing, rotary screening, and direct plant delivery of natural
              Sericite (hydrous potassium alumina silicate).
            </p>
            <p>
              Established on geological reserves holding over{" "}
              <strong className="font-semibold text-[#F2F4F8]">
                10 Lakh MT+ ({COMPANY.reservesNumeric})
              </strong>{" "}
              of high-grade ore, our operations were built to solve a persistent
              industry challenge: reliance on multi-tier traders who blend
              materials from inconsistent sources. By managing our own open-cast
              quarry leases, we guarantee single-source provenance and reliable
              multi-year tonnage commitments.
            </p>
            <p>
              Our veins yield a naturally high-alumina mineral (
              <strong className="font-semibold text-[#F2F4F8]">
                27–32% Al₂O₃
              </strong>
              ) with low ferric oxide (
              <strong className="font-semibold text-[#F2F4F8]">
                1–2.5% Fe₂O₃
              </strong>
              ), clean platy cleavage, and a specific gravity of 2.8132. From
              coarse 50 mm kiln lumps to micronized fine powder, we ship directly
              from our mine stockyard to processing lines, ceramic kilns, and
              chemical formulators across India and global markets.
            </p>
          </div>

          {/* Wide 3-Card Operations Photo Strip */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
            {WHO_WE_ARE_PHOTOS.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-md border border-[rgba(218,228,245,0.12)] bg-[#0B1426]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050A14]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-base font-semibold text-[#F2F4F8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9CA9BE] md:text-sm">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Key Figures — 2-Column Compact Grid on Phones */}
      <section className="border-y border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4F8] sm:text-3xl md:text-4xl">
              Key Figures
            </h2>
            <div className="mt-3 h-[3px] w-16 bg-[#DF8448]" />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
            {KEY_FIGURES.map((fig) => {
              const Icon = fig.icon;
              return (
                <div key={fig.unit} className="text-center">
                  <Icon
                    className="mx-auto h-9 w-9 stroke-[1.5] text-[#DF8448] sm:h-11 sm:w-11"
                    aria-hidden="true"
                  />
                  <div className="mt-3.5 font-display text-xl tracking-tight text-[#F2F4F8] sm:mt-5 sm:text-3xl md:text-[34px]">
                    <span className="font-semibold">{fig.number}</span>{" "}
                    <span className="font-normal text-[#F5AE7C]">
                      {fig.unit}
                    </span>
                  </div>
                  <p className="mx-auto mt-2.5 max-w-sm text-[11px] leading-relaxed text-[#9CA9BE] sm:mt-4 sm:text-xs md:text-sm">
                    {fig.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Quarry & Supply Operations */}
      <section className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4F8] sm:text-3xl md:text-4xl">
              Quarry &amp; Supply Operations
            </h2>
            <div className="mt-3 h-[3px] w-16 bg-[#DF8448]" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:mt-10 lg:grid-cols-4">
            {OPERATIONS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col rounded-md border border-[rgba(218,228,245,0.12)] bg-[#0B1426] p-5 sm:p-6"
              >
                <span className="font-mono text-xs font-medium text-[#DF8448]">
                  {stage.step}
                </span>
                <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-[#F2F4F8] sm:mt-3">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA9BE] md:text-sm">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Matching Widened Closing CTA */}
      <section className="border-t border-[rgba(218,228,245,0.12)] bg-[#081121] bg-obsidian-grid py-12 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DF8448]">
                Direct Bulk Supply • AP &amp; TG
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
                Ready to source{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  bulk Sericite
                </span>{" "}
                with {COMPANY.operatingEntity}?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9CA9BE]">
                Supplying processing plants, refractories, and compounding units
                directly from our {COMPANY.reservesDisplay} captive reserves.
                Request laboratory testing samples or connect with our mine
                sales desk.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-6">
              <Link
                href="/quote"
                className="inline-flex min-h-[46px] w-full items-center justify-between rounded-sm bg-[#DF8448] px-5 py-3.5 text-xs font-semibold text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54]"
              >
                <span>Request Bulk Supply Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] w-full items-center justify-between rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#0B1426] px-5 py-3.5 text-xs font-medium text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C]"
              >
                <span>Request Plant Testing Sample (500g / 1kg)</span>
                <ArrowRight
                  className="h-4 w-4 text-[#9CA9BE]"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={COMPANY.emailHref}
                className="inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14]/60 px-5 py-3 text-xs text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#DF8448]" aria-hidden="true" />
                <span className="truncate font-mono">{COMPANY.email}</span>
              </a>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COMPANY.phones.slice(0, 2).map((p) => (
                  <a
                    key={p.raw}
                    href={p.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14]/60 px-4 py-2.5 font-mono text-xs text-[#F5AE7C] transition-colors hover:border-[#DF8448]/60 hover:text-[#F2F4F8]"
                  >
                    <Phone
                      className="h-3 w-3 text-[#DF8448]"
                      aria-hidden="true"
                    />
                    <span>{p.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
