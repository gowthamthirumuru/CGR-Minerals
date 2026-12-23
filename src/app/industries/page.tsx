import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeroBanner } from "@/components/shared";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries Served",
  description:
    "Discover how CGR Minerals natural Sericite enhances Cosmetics, Ceramics, Anti-Corrosion Paints, Polymers, Rubber, Welding Electrodes, Construction Putty, and Refractories.",
};

export default function IndustriesPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Industrial Banner */}
      <PageHeroBanner
        eyebrow={`${COMPANY.operatingEntity} • Application Sectors`}
        title="Supplying Sericite for"
        accentTitle="Industry"
        imageSrc={ASSET_MANIFEST.headers.industries}
        imageAlt="Automated industrial coating and manufacturing application using precision mineral filler"
      />

      {/* Simple 2x4 Mobile / 4x2 Desktop Industries Grid Matching Products Page */}
      <section className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
              Industries We Serve
            </h2>
            <div className="mx-auto mt-3 h-[3px] w-14 bg-[#DF8448]" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#9CA9BE] md:text-base">
              Natural high-alumina phyllosilicate fractions engineered for eight
              core manufacturing and industrial sectors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-7 sm:gap-y-12 md:mt-14 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.id}`}
                className="group flex flex-col items-center text-center active:scale-[0.98]"
              >
                <h3 className="flex min-h-[2.5rem] items-end justify-center font-display text-sm font-medium leading-snug text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C] sm:min-h-[2.75rem] sm:text-base">
                  {industry.shortName}
                </h3>

                <div className="relative mt-2.5 aspect-[16/10] w-full overflow-hidden rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] transition-colors duration-300 group-hover:border-[#DF8448]/60 sm:mt-3">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 330px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <span className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center rounded-sm border border-[rgba(218,228,245,0.18)] bg-[#0B1426] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2F4F8] transition-colors group-hover:border-[#DF8448] group-hover:bg-[#DF8448] group-hover:text-[#050A14] sm:mt-4 sm:w-auto sm:px-5 sm:text-[11px]">
                  Read More
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CtaClosingBand />
    </main>
  );
}
