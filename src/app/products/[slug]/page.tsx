import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";
import { GRADE_NARRATIVES, MINERAL_GRADES } from "@/data/grades";
import { INDUSTRIES } from "@/data/industries";

export function generateStaticParams() {
  return MINERAL_GRADES.map((grade) => ({ slug: grade.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const grade = MINERAL_GRADES.find((g) => g.id === slug);
  if (!grade) return { title: "Grade Not Found" };
  return {
    title: `${grade.code} — ${grade.name}`,
    description:
      GRADE_NARRATIVES[grade.id]?.storyParagraph ?? grade.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const grade = MINERAL_GRADES.find((g) => g.id === slug);
  if (!grade) notFound();

  const narrative = GRADE_NARRATIVES[grade.id] ?? {
    headlineSummary: grade.shortTag,
    storyParagraph: grade.description,
  };

  const relatedIndustries = INDUSTRIES.filter((ind) =>
    grade.relatedIndustryIds.includes(ind.id)
  );
  const otherGrades = MINERAL_GRADES.filter((g) => g.id !== grade.id);

  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Product Introduction Hero — Simple, Narrative-Led + Single Real Photo */}
      <section className="border-b border-[rgba(218,228,245,0.12)] pt-24 pb-12 md:pt-32 md:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link
            href="/products"
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Products</span>
          </Link>

          <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Left Plain-English Overview */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]">
                <span className="text-[#DF8448]">{grade.code}</span>
                <span className="text-[#6C7A91]">•</span>
                <span className="text-[#F5AE7C]">{grade.sizeLabel}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F4F8] sm:text-4xl md:text-5xl">
                {grade.name}
              </h1>

              <p className="mt-3 font-serif text-lg italic leading-snug text-[#F5AE7C] md:text-xl">
                {narrative.headlineSummary}
              </p>

              {/* Simple, Easy-to-Read Paragraph */}
              <div className="mt-6 border-t border-[rgba(218,228,245,0.12)] pt-6">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DF8448]">
                  About This Grade
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D0D8E6] md:text-base md:leading-[1.75]">
                  {narrative.storyParagraph}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  href={`/quote?grade=${encodeURIComponent(grade.name)}`}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/quality-lab"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#081121] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto"
                >
                  <span>View Lab Assay Report</span>
                </Link>
              </div>
            </div>

            {/* Right Single Authentic Gallery Photograph */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] p-2.5">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-[#050A14]">
                  <Image
                    src={grade.image}
                    alt={`${grade.name} (${grade.code}) genuine production sample`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                  <span>Genuine Quarry Production Lot</span>
                  <span className="text-[#D4C5A9]">
                    {grade.code} • {grade.sizeLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean & Practical Specifications Table + Where It Is Used */}
      <section className="bg-[#081121] py-12 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Easy-to-Scan Supply & Spec Ledger */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4F8]">
                Key Specifications &amp; Supply
              </h2>
              <p className="mt-2 text-sm text-[#9CA9BE]">
                Essential technical and dispatch details for plant procurement.
              </p>

              <dl className="mt-6 divide-y divide-[rgba(218,228,245,0.1)] border-y border-[rgba(218,228,245,0.12)] text-sm">
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Particle Size
                  </dt>
                  <dd className="font-medium text-[#F2F4F8] sm:col-span-8">
                    {grade.sizeComparisonNote}
                  </dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Moisture Limit
                  </dt>
                  <dd className="font-medium text-[#F2F4F8] sm:col-span-8">
                    {grade.moistureSpec}
                  </dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Key Chemistry
                  </dt>
                  <dd className="font-medium text-[#D4C5A9] sm:col-span-8">
                    SiO₂ 46–62% • Al₂O₃ 27–32% • Fe₂O₃ 1–2.5%
                  </dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Best Suited For
                  </dt>
                  <dd className="text-[#D0D8E6] sm:col-span-8">
                    {grade.buyerPersona}
                  </dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Machinery Fit
                  </dt>
                  <dd className="text-[#D0D8E6] sm:col-span-8">
                    {grade.targetEquipment}
                  </dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] sm:col-span-4">
                    Packaging
                  </dt>
                  <dd className="text-[#D0D8E6] sm:col-span-8">
                    {grade.dispatchFormats.join(" • ")}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Practical Applications & Industries */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4F8]">
                Where It Is Used
              </h2>
              <p className="mt-2 text-sm text-[#9CA9BE]">
                Common manufacturing applications and verified industry matches.
              </p>

              <ul className="mt-6 divide-y divide-[rgba(218,228,245,0.1)] border-y border-[rgba(218,228,245,0.12)]">
                {grade.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-3 py-3.5 text-sm text-[#D0D8E6]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#DF8448]"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F5AE7C]">
                    Recommended Industries
                  </span>
                  <Link
                    href="/industries"
                    className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] transition-colors hover:text-[#F2F4F8]"
                  >
                    All Sectors →
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {relatedIndustries.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      className="group flex min-h-[46px] items-center justify-between rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#0B1426] p-3.5 transition-colors hover:border-[#DF8448]/60"
                    >
                      <span className="truncate font-display text-sm font-medium text-[#F2F4F8] transition-colors group-hover:text-[#F5AE7C]">
                        {ind.shortName}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#9CA9BE] transition-transform group-hover:translate-x-1 group-hover:text-[#DF8448]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Simple Switcher to Other Grades */}
          <div className="mt-12 border-t border-[rgba(218,228,245,0.1)] pt-8 md:mt-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C7A91]">
              Compare Other Sericite Grades
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {otherGrades.map((other) => (
                <Link
                  key={other.id}
                  href={`/products/${other.id}`}
                  className="group flex min-h-[52px] items-center justify-between rounded-sm border border-[rgba(218,228,245,0.1)] bg-[#050A14]/70 px-4 py-3 transition-colors hover:border-[#DF8448]/55"
                >
                  <div>
                    <div className="font-mono text-[10px] text-[#DF8448]">
                      {other.code} • {other.sizeLabel}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-medium text-[#F2F4F8] group-hover:text-[#F5AE7C]">
                      {other.name}
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#9CA9BE] transition-transform group-hover:translate-x-0.5 group-hover:text-[#DF8448]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CtaClosingBand />
    </main>
  );
}
