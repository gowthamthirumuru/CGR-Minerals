import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { MINERAL_GRADES } from "@/data/grades";
import { INDUSTRIES } from "@/data/industries";

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.id === slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: industry.name,
    description: industry.tagline,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.id === slug);
  if (!industry) notFound();

  const matchingGrades = MINERAL_GRADES.filter((grade) =>
    industry.matchingGradeIds.includes(grade.id)
  );

  return (
    <main>
      {/* Sector Header */}
      <section className="border-b border-[rgba(218,228,245,0.1)] bg-[#050A14] pb-12 pt-24 text-[#F2F4F8] md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link
            href="/industries"
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Industries</span>
          </Link>

          <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                <span className="text-[#DF8448]">Sector {industry.index}</span>
                <span className="text-[#6C7A91]">•</span>
                <span className="text-[#9CA9BE]">
                  {industry.keyChemicalDriver}
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F4F8] sm:text-4xl md:text-5xl">
                {industry.name}
              </h1>
              <p className="mt-3 font-serif text-xl italic text-[#F5AE7C] sm:text-2xl">
                {industry.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA9BE] sm:mt-5 sm:text-base">
                {industry.overview}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href={`/quote?industry=${encodeURIComponent(industry.name)}`}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Request Sector Sample / Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/quality-lab"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#0B1426] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto"
                >
                  <span>Lab Assay Data</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="frame-brackets-dark border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#03070E]">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]">
                  <span>Recommended Grade</span>
                  <span className="text-[#DF8448]">
                    {industry.recommendedGrade}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Functional Role, Benefits & Technical Properties */}
      <section className="border-b border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 text-[#F2F4F8] md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
                  Formulation Mechanism
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F2F4F8]">
                  Functional Mineral Role
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA9BE] sm:text-base">
                  {industry.functionalRole}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
                  Performance Advantages
                </h2>
                <ul className="mt-4 space-y-3">
                  {industry.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 border border-[rgba(218,228,245,0.12)] bg-[#0B1426] p-4 text-sm leading-relaxed text-[#F2F4F8]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#DF8448]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:space-y-8">
              <div className="border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-5 sm:p-6">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
                  Sector Technical Parameters
                </div>
                <div className="mt-5 divide-y divide-[rgba(218,228,245,0.1)]">
                  {industry.technicalProperties.map((prop) => (
                    <div key={prop.label} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#9CA9BE]">
                          {prop.label}
                        </span>
                        <span className="font-display text-base font-semibold text-[#F2F4F8]">
                          {prop.value}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#9CA9BE]">
                        {prop.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-5 sm:p-6">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
                  Compatible CGR Grades
                </div>
                <div className="mt-4 space-y-3">
                  {matchingGrades.map((grade) => (
                    <Link
                      key={grade.id}
                      href={`/products/${grade.id}`}
                      className="group flex min-h-[52px] items-center justify-between border border-[rgba(218,228,245,0.12)] bg-[#050A14] p-4 transition-colors hover:border-[#DF8448]"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-[#DF8448]">
                          {grade.code} • {grade.sizeLabel}
                        </span>
                        <div className="mt-0.5 font-display text-base font-semibold text-[#F2F4F8]">
                          {grade.name}
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-[#9CA9BE] transition-transform group-hover:translate-x-1 group-hover:text-[#DF8448]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
