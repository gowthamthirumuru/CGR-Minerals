import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { FadeRise, MaskedReveal } from "@/components/motion/MaskedReveal";

export function IndustryIndexShowcase() {
  return (
    <section className="border-t border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 text-[#F2F4F8] md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Left-Aligned Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(218,228,245,0.1)] pb-6 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              Sector Applications
            </span>
            <MaskedReveal className="mt-2">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F2F4F8] md:text-5xl">
                Built for{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  eight core industries.
                </span>
              </h2>
            </MaskedReveal>
          </div>
          <FadeRise delay={0.08}>
            <Link
              href="/industries"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5AE7C] transition-colors hover:text-[#F2F4F8]"
            >
              <span>Explore Full Application Matrix</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeRise>
        </div>

        {/* Compact 2-Column Visual Grid on Phones -> Editorial Row Directory on Tablet/Desktop */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:mt-0 md:grid-cols-2 md:gap-0 md:divide-y md:divide-[rgba(218,228,245,0.1)] md:border-b md:border-[rgba(218,228,245,0.1)]">
          {INDUSTRIES.map((industry, idx) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.id}`}
              className={`group flex flex-col overflow-hidden rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#0B1426] transition-all active:scale-[0.98] md:flex-row md:items-center md:gap-6 md:rounded-none md:border-0 md:bg-transparent md:px-5 md:py-5 md:hover:bg-[#0B1426]/90 ${
                idx % 2 === 1 ? "md:border-l md:border-[rgba(218,228,245,0.1)]" : ""
              }`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#050A14] md:aspect-auto md:h-24 md:w-32 md:rounded-sm md:border md:border-[rgba(218,228,245,0.14)]">
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 140px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Concise Copy */}
              <div className="flex min-w-0 flex-1 flex-col justify-between p-3 md:p-0">
                <div className="flex items-center justify-between gap-1.5 md:justify-start md:gap-2.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#DF8448]">
                    {industry.index}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#6C7A91] transition-colors group-hover:text-[#DF8448] md:hidden"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1 font-display text-sm font-semibold leading-snug text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C] md:mt-0.5 md:text-lg">
                  {industry.shortName}
                </h3>
                <p className="mt-1.5 hidden line-clamp-2 text-sm leading-relaxed text-[#9CA9BE] md:block">
                  {industry.tagline}
                </p>
              </div>

              <ArrowUpRight
                className="hidden h-4 w-4 shrink-0 text-[#6C7A91] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#DF8448] md:block"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
