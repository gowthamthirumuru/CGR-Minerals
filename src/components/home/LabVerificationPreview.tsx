import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import {
  LAB_ASSAY_CHEMICALS,
  OFFICIAL_LAB_ACCREDITATIONS,
  PHYSICAL_PROPERTIES,
} from "@/data/labAssay";
import { FadeRise, MaskedReveal } from "@/components/motion/MaskedReveal";

export function LabVerificationPreview() {
  const headlineOxides = LAB_ASSAY_CHEMICALS.slice(0, 4);
  const secondaryOxides = LAB_ASSAY_CHEMICALS.slice(4);

  return (
    <section className="border-t border-[rgba(218,228,245,0.1)] bg-[#050A14] py-12 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative & Actions */}
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              Tri-Lab Certified Assay
            </span>
            <MaskedReveal className="mt-2.5 md:mt-3">
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] md:text-4xl">
                Verified purity on{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  every lot.
                </span>
              </h2>
            </MaskedReveal>

            <FadeRise delay={0.08}>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA9BE] md:mt-5 md:text-base">
                Every dispatch batch undergoes quantitative XRF and wet-chemical
                testing for consistent silica-alumina ratios and low ferric
                oxide purity.
              </p>

              {/* Lab Accreditations List */}
              <ul className="mt-5 space-y-2 border-t border-[rgba(218,228,245,0.1)] pt-4 md:mt-6 md:space-y-2.5 md:pt-5">
                {OFFICIAL_LAB_ACCREDITATIONS.map((lab) => (
                  <li
                    key={lab.institution}
                    className="flex items-start gap-2.5 text-xs text-[#9CA9BE]"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <span>{lab.institution}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/quality-lab"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Full Lab Reports</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex min-h-[40px] items-center justify-center border-b border-[rgba(223,132,72,0.5)] pb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#F5AE7C] transition-colors hover:border-[#F2F4F8] hover:text-[#F2F4F8] sm:justify-start"
                >
                  Order 1 kg Sample →
                </Link>
              </div>
            </FadeRise>
          </div>

          {/* Right: Clean Architectural Spec Sheet */}
          <div className="lg:col-span-8">
            {/* 4 Major Oxides in a clean typographic grid */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[rgba(218,228,245,0.1)] border border-[rgba(218,228,245,0.12)] bg-[#081121] sm:grid-cols-4 sm:divide-y-0">
              {headlineOxides.map((chem) => (
                <div key={chem.symbol} className="p-4 sm:p-5 md:p-6">
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#DF8448]">
                    {chem.symbol}
                  </div>
                  <div className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F2F4F8] sm:mt-3 sm:text-2xl md:text-3xl">
                    {chem.range}
                  </div>
                  <div className="mt-2 h-0.5 w-8 bg-[#DF8448]/60" />
                  <div className="mt-2 text-xs text-[#9CA9BE]">{chem.name}</div>
                </div>
              ))}
            </div>

            {/* Secondary Chemistry + Physical Properties Hairline Table */}
            <div className="mt-5 grid gap-x-10 gap-y-0 divide-y divide-[rgba(218,228,245,0.1)] border-y border-[rgba(218,228,245,0.1)] md:mt-6 md:grid-cols-2">
              {secondaryOxides.map((chem) => (
                <div
                  key={chem.symbol}
                  className="flex items-center justify-between gap-4 py-3.5 md:py-4"
                >
                  <span className="text-xs text-[#9CA9BE]">
                    {chem.name}{" "}
                    <span className="font-mono text-[#6C7A91]">
                      ({chem.symbol})
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-sm font-semibold text-[#F5AE7C]">
                    {chem.range}
                  </span>
                </div>
              ))}

              {PHYSICAL_PROPERTIES.map((prop) => (
                <div
                  key={prop.property}
                  className="flex items-center justify-between gap-4 py-3.5 md:py-4"
                >
                  <span className="text-xs text-[#9CA9BE]">{prop.property}</span>
                  <span className="text-right font-mono text-xs font-semibold text-[#F2F4F8]">
                    {prop.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
