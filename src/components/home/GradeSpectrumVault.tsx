import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MINERAL_GRADES } from "@/data/grades";
import { FadeRise, MaskedReveal } from "@/components/motion/MaskedReveal";

export function GradeSpectrumVault() {
  return (
    <section className="border-t border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Left-Aligned Header Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(218,228,245,0.1)] pb-6 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              Calibrated Product Line
            </span>
            <MaskedReveal className="mt-2">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
                Four precision{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  Sericite cuts.
                </span>
              </h2>
            </MaskedReveal>
          </div>
          <FadeRise delay={0.08} className="md:text-right">
            <Link
              href="/products"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5AE7C] transition-colors hover:text-[#F2F4F8]"
            >
              <span>Compare All Specifications</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeRise>
        </div>

        {/* 2x2 Architectural Horizontal Specimen Splits */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-6 md:mt-10 lg:grid-cols-2">
          {MINERAL_GRADES.map((grade) => {
            return (
              <Link
                key={grade.id}
                href={`/products/${grade.id}`}
                className="group grid overflow-hidden rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#0B1426] transition-all duration-300 active:scale-[0.99] hover:border-[#DF8448]/60 sm:grid-cols-12"
              >
                {/* Left Real Gallery Photo */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050A14] sm:col-span-5 sm:aspect-auto sm:min-h-[220px]">
                  <Image
                    src={grade.image}
                    alt={`${grade.name} — ${grade.sizeLabel}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0B1426]/40" />
                </div>

                {/* Right Clean Technical Summary */}
                <div className="flex flex-col justify-between p-4 sm:col-span-7 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DF8448]">
                        {grade.code}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]">
                        {grade.sizeLabel}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C] sm:mt-3 sm:text-xl">
                      {grade.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9CA9BE]">
                      {grade.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[rgba(218,228,245,0.08)] pt-3.5 sm:mt-5 sm:pt-4">
                    <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C7A91]">
                      {grade.shortTag}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5AE7C] transition-colors group-hover:text-[#DF8448]">
                      <span>Specs</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
