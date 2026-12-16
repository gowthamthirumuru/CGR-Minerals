"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import {
  LAB_ASSAY_CHEMICALS,
  OFFICIAL_LAB_ACCREDITATIONS,
  VERIFIED_OXIDE_ASSAYS,
} from "@/data/labAssay";
import { cn } from "@/lib/utils";

const BENEFICIARY_INDUSTRIES: Record<
  string,
  { id: string; label: string }[]
> = {
  "SiO₂": [
    { id: "paints-coatings", label: "Paints & Coatings" },
    { id: "construction-putty", label: "Construction & Putty" },
    { id: "plastics-polymers", label: "Plastics & Polymers" },
  ],
  "Al₂O₃": [
    { id: "ceramics-tiles", label: "Ceramics & Tiles" },
    { id: "refractories-foundry", label: "Refractories & Milling" },
    { id: "plastics-polymers", label: "Plastics & Polymers" },
  ],
  "K₂O": [
    { id: "ceramics-tiles", label: "Ceramics & Tiles" },
    { id: "welding-electrodes", label: "Welding Electrodes" },
    { id: "refractories-foundry", label: "Refractories & Milling" },
  ],
  "Fe₂O₃": [
    { id: "cosmetics-care", label: "Cosmetics & Care" },
    { id: "ceramics-tiles", label: "Ceramics & Tiles" },
    { id: "construction-putty", label: "Construction & Putty" },
  ],
  LOI: [
    { id: "ceramics-tiles", label: "Ceramics & Tiles" },
    { id: "welding-electrodes", label: "Welding Electrodes" },
    { id: "rubber-elastomers", label: "Rubber & Tires" },
  ],
  MgO: [
    { id: "ceramics-tiles", label: "Ceramics & Tiles" },
    { id: "refractories-foundry", label: "Refractories & Milling" },
    { id: "paints-coatings", label: "Paints & Coatings" },
  ],
};

const HEADLINE_METRICS = [
  { label: "Silicon Dioxide (SiO₂)", value: "46–62%", sub: "GSI Assay: 50.29%" },
  { label: "Aluminum Oxide (Al₂O₃)", value: "27–32%", sub: "GSI Assay: 31.29%" },
  { label: "Low Ferric Oxide (Fe₂O₃)", value: "1–2.5%", sub: "LUCID Assay: 1.75%" },
  { label: "Specific Gravity", value: "2.8132", sub: "LUCID & NRDCS Verified" },
];

const QUALITY_STEPS = [
  {
    step: "01",
    title: "Vein Selection",
    detail:
      "Manual sorting isolates bright, low-iron Sericite strata from overburden.",
  },
  {
    step: "02",
    title: "Sizing & Moisture Control",
    detail:
      "Multi-stage screening holds target fractions and keeps moisture under 0.8–1.5%.",
  },
  {
    step: "03",
    title: "Tri-Lab Lot Verification",
    detail:
      "Representative composite cuts confirm core silica, alumina, and potash ratios.",
  },
  {
    step: "04",
    title: "Retain Sample & Dispatch",
    detail:
      "Sealed retain samples accompany shipments; 1 kg trial cuts ship on request.",
  },
];

export function LabAssayDashboard() {
  const [selectedSymbol, setSelectedSymbol] = useState(
    LAB_ASSAY_CHEMICALS[0].symbol
  );

  const activeChem =
    LAB_ASSAY_CHEMICALS.find((c) => c.symbol === selectedSymbol) ??
    LAB_ASSAY_CHEMICALS[0];

  const activeAssayRow = VERIFIED_OXIDE_ASSAYS.find(
    (row) => row.symbol === activeChem.symbol
  );

  return (
    <div>
      {/* 1. Executive Summary & 4 Clean Key Numbers */}
      <section className="no-print border-b border-[rgba(218,228,245,0.1)] bg-[#050A14] py-12 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5AE7C]">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#4ADE80]"
                  aria-hidden="true"
                />
                <span>Verified by GSI, LUCID (NABL) &amp; NRDCS</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
                Certified Purity &amp;{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  Assay Data
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA9BE] md:text-base">
                Clear, audited chemical and physical benchmarks for{" "}
                {COMPANY.operatingEntity} natural high-alumina Sericite—built
                for formulation chemists and procurement teams.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#081121] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto sm:border-transparent sm:bg-[#DF8448] sm:text-[#050A14] sm:hover:bg-[#EA8E54] sm:hover:text-[#050A14]"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print Data Sheet</span>
              </button>
              <Link
                href="/quote"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:w-auto sm:border sm:border-[rgba(218,228,245,0.2)] sm:bg-[#081121] sm:text-[#F2F4F8] sm:hover:border-[#DF8448] sm:hover:bg-[#081121] sm:hover:text-[#F5AE7C]"
              >
                <span>Order 1 kg Test Sample</span>
              </Link>
            </div>
          </div>

          {/* 4 Headline Numbers — 2x2 Compact Grid on Mobile */}
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[rgba(218,228,245,0.12)] bg-[rgba(218,228,245,0.12)] md:mt-12 lg:grid-cols-4">
            {HEADLINE_METRICS.map((item) => (
              <div key={item.label} className="bg-[#081121] p-4 sm:p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA9BE] sm:text-[11px]">
                  {item.label}
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] sm:mt-2 sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#F5AE7C] sm:mt-1.5 sm:text-xs">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Polished Interactive Oxide Explorer */}
      <section className="no-print border-b border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(218,228,245,0.1)] pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
                Chemical Explorer
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
                Explore Each Mineral{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  Component
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9CA9BE]">
              Select any oxide component to inspect its target range, tri-lab
              readings, and industrial performance role.
            </p>
          </div>

          {/* Mobile Quick-Switch Oxide Pill Tabs (avoids vertical scrolling between buttons and inspector) */}
          <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:hidden">
            {LAB_ASSAY_CHEMICALS.map((chem) => {
              const active = chem.symbol === activeChem.symbol;
              return (
                <button
                  key={chem.symbol}
                  type="button"
                  onClick={() => setSelectedSymbol(chem.symbol)}
                  className={cn(
                    "flex min-h-[44px] flex-col items-center justify-center rounded-sm border px-2 py-2 font-mono transition-colors active:scale-95",
                    active
                      ? "border-[#DF8448] bg-[#DF8448] text-[#050A14]"
                      : "border-[rgba(218,228,245,0.14)] bg-[#0B1426] text-[#F2F4F8]"
                  )}
                >
                  <span className="text-xs font-semibold">{chem.symbol}</span>
                  <span
                    className={cn(
                      "mt-0.5 text-[10px]",
                      active ? "text-[#050A14]/80" : "text-[#9CA9BE]"
                    )}
                  >
                    {chem.range}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch">
            {/* Desktop Left Component Selector */}
            <div className="hidden flex-col justify-between divide-y divide-[rgba(218,228,245,0.08)] overflow-hidden rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#0B1426] lg:col-span-5 lg:flex">
              {LAB_ASSAY_CHEMICALS.map((chem) => {
                const active = chem.symbol === activeChem.symbol;
                const barWidth = Math.max(
                  8,
                  Math.min(100, Math.round((chem.maxVal / 65) * 100))
                );
                return (
                  <button
                    key={chem.symbol}
                    type="button"
                    onClick={() => setSelectedSymbol(chem.symbol)}
                    className={cn(
                      "group w-full px-5 py-4 text-left transition-colors",
                      active
                        ? "bg-[#111E36]"
                        : "hover:bg-[#0E192F]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            "inline-flex min-w-[3.25rem] justify-center rounded-sm px-2.5 py-1 font-mono text-xs font-semibold transition-colors",
                            active
                              ? "bg-[#DF8448] text-[#050A14]"
                              : "border border-[rgba(218,228,245,0.14)] bg-[#050A14] text-[#F5AE7C]"
                          )}
                        >
                          {chem.symbol}
                        </span>
                        <div>
                          <div className="font-display text-sm font-semibold text-[#F2F4F8]">
                            {chem.name}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6C7A91]">
                            {chem.highlight
                              ? "Primary Composition"
                              : "Secondary Trace"}
                          </div>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "font-mono text-sm font-semibold",
                          active ? "text-[#DF8448]" : "text-[#F5AE7C]"
                        )}
                      >
                        {chem.range}
                      </span>
                    </div>

                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#050A14]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          active ? "bg-[#DF8448]" : "bg-[#3A4D6E]"
                        )}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Clean Deep-Dive Inspector */}
            <div className="flex flex-col justify-between rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-5 sm:p-6 md:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[rgba(218,228,245,0.1)] pb-4 sm:pb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#DF8448] sm:text-[11px] sm:tracking-[0.16em]">
                      Component Analysis • {activeChem.minVal}% to{" "}
                      {activeChem.maxVal}% Tolerance
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F2F4F8] sm:text-2xl md:text-3xl">
                      {activeChem.name}{" "}
                      <span className="font-mono text-lg text-[#F5AE7C] sm:text-xl">
                        ({activeChem.symbol})
                      </span>
                    </h3>
                  </div>

                  <span className="rounded-sm border border-[#DF8448]/50 bg-[#050A14] px-3 py-1.5 font-mono text-sm font-semibold text-[#F2F4F8] sm:px-3.5 sm:text-base">
                    {activeChem.range}
                  </span>
                </div>

                {/* Why This Matters */}
                <div className="mt-5 sm:mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                    Why It Matters in Manufacturing
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D0D8E6] md:text-base">
                    {activeChem.role}
                  </p>
                  {activeAssayRow && (
                    <p className="mt-2 font-mono text-xs text-[#F5AE7C]">
                      Key Function: {activeAssayRow.industrialRole}
                    </p>
                  )}
                </div>

                {/* Tri-Lab Verification Readings */}
                {activeAssayRow && (
                  <div className="mt-6 sm:mt-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                        Independent Laboratory Results
                      </span>
                      <span className="font-mono text-[10px] text-[#6C7A91]">
                        Method: {activeAssayRow.testMethod}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                      <div className="rounded-sm border border-[rgba(218,228,245,0.1)] bg-[#050A14]/80 p-3 sm:p-4">
                        <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C7A91] sm:text-[10px]">
                          GSI Assay
                        </div>
                        <div className="mt-1 font-display text-base font-semibold text-[#F2F4F8] sm:mt-1.5 sm:text-xl">
                          {activeAssayRow.gsiAssay}
                        </div>
                      </div>
                      <div className="rounded-sm border border-[rgba(218,228,245,0.1)] bg-[#050A14]/80 p-3 sm:p-4">
                        <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C7A91] sm:text-[10px]">
                          LUCID NABL
                        </div>
                        <div className="mt-1 font-display text-base font-semibold text-[#F2F4F8] sm:mt-1.5 sm:text-xl">
                          {activeAssayRow.lucidAssay}
                        </div>
                      </div>
                      <div className="rounded-sm border border-[rgba(218,228,245,0.1)] bg-[#050A14]/80 p-3 sm:p-4">
                        <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#6C7A91] sm:text-[10px]">
                          NRDCS
                        </div>
                        <div className="mt-1 font-display text-base font-semibold text-[#F5AE7C] sm:mt-1.5 sm:text-xl">
                          {activeAssayRow.nrdcsAssay}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Clickable Matching Industries */}
                <div className="mt-6 sm:mt-7">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA9BE]">
                    Key Industries Benefiting
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(
                      BENEFICIARY_INDUSTRIES[activeChem.symbol] ??
                      BENEFICIARY_INDUSTRIES["SiO₂"]
                    ).map((sector) => (
                      <Link
                        key={sector.id}
                        href={`/industries/${sector.id}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#050A14] px-3 py-1.5 text-xs text-[#D0D8E6] transition-colors hover:border-[#DF8448] hover:text-[#F2F4F8]"
                      >
                        <span>{sector.label}</span>
                        <ArrowRight
                          className="h-3 w-3 text-[#DF8448]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[rgba(218,228,245,0.1)] pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                <a
                  href="#technical-data-sheet"
                  className="inline-flex min-h-[40px] items-center justify-center font-mono text-xs uppercase tracking-[0.12em] text-[#9CA9BE] transition-colors hover:text-[#F2F4F8] sm:justify-start"
                >
                  Jump to Full Data Sheet ↓
                </a>
                <Link
                  href="/quote"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:w-auto"
                >
                  <span>Request Trial Sample</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Official Lab Data Sheet — Mobile Cards + Desktop 6-Col Assay Table */}
      <section id="technical-data-sheet" className="bg-[#050A14] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(218,228,245,0.12)] pb-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
                Technical Reference
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
                Full 11-Oxide{" "}
                <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                  Assay Sheet
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9CA9BE]">
              Quantitative XRF &amp; wet-chemistry comparison cross-verified
              across GSI, LUCID NABL, and NRDCS laboratories.
            </p>
          </div>

          {/* Mobile Stacked Card Layout — Zero Horizontal Scrolling */}
          <div className="mt-6 grid grid-cols-1 gap-3 md:hidden">
            {VERIFIED_OXIDE_ASSAYS.map((row) => (
              <div
                key={row.symbol}
                className="rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#081121] p-4"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-[rgba(218,228,245,0.08)] pb-2.5">
                  <div>
                    <span className="font-mono text-sm font-semibold text-[#DF8448]">
                      {row.symbol}
                    </span>{" "}
                    <span className="text-xs font-medium text-[#F2F4F8]">
                      {row.name.split(" (")[0]}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[#9CA9BE]">
                    {row.testMethod}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                      Typical Spec
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#F2F4F8]">
                      {row.typicalRange}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                      GSI Assay
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#F2F4F8]">
                      {row.gsiAssay}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                      LUCID NABL
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#F2F4F8]">
                      {row.lucidAssay}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                      NRDCS
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#F5AE7C]">
                      {row.nrdcsAssay}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 6-Column Assay Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#081121] md:block">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[rgba(218,228,245,0.12)] bg-[#0B1426] font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]">
                  <th className="px-5 py-4">Oxide</th>
                  <th className="px-5 py-4">Typical Spec</th>
                  <th className="px-5 py-4">GSI Assay</th>
                  <th className="px-5 py-4">LUCID NABL</th>
                  <th className="px-5 py-4">NRDCS</th>
                  <th className="px-5 py-4">Test Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(218,228,245,0.08)]">
                {VERIFIED_OXIDE_ASSAYS.map((row) => (
                  <tr
                    key={row.symbol}
                    className="transition-colors hover:bg-[#0E192F]"
                  >
                    <td className="px-5 py-3.5">
                      <span className="font-mono font-semibold text-[#DF8448]">
                        {row.symbol}
                      </span>{" "}
                      <span className="text-xs text-[#9CA9BE]">
                        {row.name.split(" (")[0]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#F2F4F8]">
                      {row.typicalRange}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#F2F4F8]">
                      {row.gsiAssay}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#F2F4F8]">
                      {row.lucidAssay}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#F5AE7C]">
                      {row.nrdcsAssay}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#9CA9BE]">
                      {row.testMethod}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Simple 4-Step Quality Discipline & Accredited Labs */}
      <section className="no-print border-t border-[rgba(218,228,245,0.1)] bg-[#081121] py-12 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DF8448]">
              Batch Control
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] md:text-4xl">
              Four-Step Quality{" "}
              <span className="text-copper-gradient pr-1 font-serif font-normal italic">
                Discipline
              </span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:mt-10 lg:grid-cols-4">
            {QUALITY_STEPS.map((q) => (
              <div
                key={q.step}
                className="rounded-sm border-t-2 border-[#DF8448]/80 bg-[#0B1426] p-5 sm:p-6"
              >
                <div className="font-mono text-xs font-semibold text-[#DF8448]">
                  STEP {q.step}
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F2F4F8] sm:mt-2.5">
                  {q.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA9BE] md:text-sm">
                  {q.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Clean 3-Column Accredited Labs Row */}
          <div className="mt-8 grid gap-4 border-t border-[rgba(218,228,245,0.1)] pt-8 md:mt-10 md:grid-cols-3 md:gap-5 md:pt-10">
            {OFFICIAL_LAB_ACCREDITATIONS.map((lab) => (
              <div
                key={lab.institution}
                className="flex flex-col justify-between rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#0B1426] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-display text-sm font-semibold text-[#F2F4F8]">
                      {lab.institution}
                    </div>
                    <div className="mt-1 text-xs text-[#F5AE7C]">
                      {lab.certification}
                    </div>
                  </div>
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4 border-t border-[rgba(218,228,245,0.08)] pt-3 font-mono text-[10px] text-[#6C7A91]">
                  {lab.reports}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
