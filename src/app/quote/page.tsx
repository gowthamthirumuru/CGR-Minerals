import { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { QuoteConfigurator } from "@/components/domain/QuoteConfigurator";
import { MaskedReveal } from "@/components/motion/MaskedReveal";

export const metadata: Metadata = {
  title: "Request Bulk Quote (RFQ)",
  description:
    "Configure bulk Sericite mineral shipments or request lab evaluation sample pouches directly from CGR Minerals.",
};

export default function QuotePage() {
  return (
    <main className="bg-[#050A14] pb-14 pt-24 text-[#F2F4F8] md:pb-24 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(218,228,245,0.12)] pb-3.5 font-mono text-[11px] uppercase tracking-[0.16em] sm:text-xs sm:pb-4">
          <span className="text-[#DF8448]">Bulk Procurement Configurator</span>
          <span className="text-[#9CA9BE]">
            {COMPANY.reservesDisplay} Reserve Backing
          </span>
        </div>

        <div className="my-7 max-w-3xl md:my-10">
          <MaskedReveal immediate>
            <h1 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#F2F4F8] sm:text-4xl md:text-6xl">
              Configure your{" "}
              <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                Sericite RFQ.
              </span>
            </h1>
          </MaskedReveal>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA9BE] sm:mt-4 sm:text-base">
            Select your target mineral fraction, tonnage tier, and packing
            format to receive ex-mine or port-delivered pricing along with
            GSI/NABL assay certificates.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-8 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA9BE]">
              Loading RFQ configurator...
            </div>
          }
        >
          <QuoteConfigurator />
        </Suspense>
      </div>
    </main>
  );
}
