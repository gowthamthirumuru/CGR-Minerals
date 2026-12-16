import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { MaskedReveal } from "@/components/motion/MaskedReveal";

export function CtaClosingBand() {
  return (
    <section className="border-t border-[rgba(218,228,245,0.12)] bg-[#081121] py-14 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
            Direct Industrial Supply
          </span>
          <MaskedReveal className="mt-2.5 md:mt-3">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
              Ready to source reliable Sericite{" "}
              <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                with {COMPANY.operatingEntity}?
              </span>
            </h2>
          </MaskedReveal>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#9CA9BE] md:mt-5 md:text-base">
            Order 1 kg laboratory test samples, third-party assay dossiers, or
            scheduled bulk tonnage directly from AP &amp; TG.
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/quote"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#DF8448] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] sm:w-auto"
            >
              <span>Request Bulk Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#050A14] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto"
            >
              <span>Contact Sales Desk</span>
            </Link>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 font-mono text-xs text-[#9CA9BE] sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-6">
            <a
              href={COMPANY.phones[0].href}
              className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#F2F4F8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#DF8448]" aria-hidden="true" />
              <span>{COMPANY.phones[0].display}</span>
            </a>
            <span className="hidden text-[#6C7A91] sm:inline">•</span>
            <a
              href={COMPANY.emailHref}
              className="inline-flex min-h-[40px] items-center gap-2 break-all transition-colors hover:text-[#F2F4F8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#DF8448]" aria-hidden="true" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
