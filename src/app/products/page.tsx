import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeroBanner } from "@/components/shared";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";
import { MINERAL_GRADES } from "@/data/grades";

export const metadata: Metadata = {
  title: "Mineral Grades & Products",
  description:
    "Explore CGR Minerals' four calibrated Sericite fractions: 50 mm Rock Lumps (CGR-S50), 20 mm Screened Aggregates (CGR-S20), 3–8 mm Graded Granules (CGR-S08), and Sericite Powder (CGR-SPW).",
};

export default function ProductsPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Processing Stages Banner */}
      <PageHeroBanner
        eyebrow={`${COMPANY.operatingEntity} • Calibrated Sericite Fractions`}
        title="Mineral"
        accentTitle="Products"
        imageSrc={ASSET_MANIFEST.headers.products}
        imageAlt="Natural Sericite mineral processing stages from raw quarry boulders to crushed chips, granules, and fine micronized powder"
      />

      {/* Minimal 2x2 Mobile / 4-in-a-Row Desktop Gallery Showcase */}
      <section className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
              Our Products
            </h2>
            <div className="mx-auto mt-3 h-[3px] w-14 bg-[#DF8448]" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#9CA9BE] md:text-base">
              Four mechanically screened and milled natural Sericite fractions
              sourced directly from our captive AP &amp; TG deposits.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 md:mt-14 lg:grid-cols-4">
            {MINERAL_GRADES.map((grade) => (
              <Link
                key={grade.id}
                href={`/products/${grade.id}`}
                className="group flex flex-col items-center text-center active:scale-[0.98]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] transition-colors duration-300 group-hover:border-[#DF8448]/60">
                  <Image
                    src={grade.image}
                    alt={`${grade.name} (${grade.code})`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 330px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-3.5 font-display text-sm font-medium tracking-[-0.015em] text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C] sm:mt-5 sm:text-lg">
                  {grade.name}
                </h3>

                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA9BE] sm:text-[11px] sm:tracking-[0.14em]">
                  {grade.code} • {grade.sizeLabel}
                </span>

                <span className="mt-3.5 inline-flex min-h-[38px] w-full items-center justify-center rounded-sm border border-[rgba(218,228,245,0.18)] bg-[#0B1426] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2F4F8] transition-colors group-hover:border-[#DF8448] group-hover:bg-[#DF8448] group-hover:text-[#050A14] sm:mt-5 sm:w-auto sm:px-6 sm:py-2.5 sm:text-[11px] sm:tracking-[0.16em]">
                  Read More
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consistent Closing Inquiry Band */}
      <CtaClosingBand />
    </main>
  );
}
