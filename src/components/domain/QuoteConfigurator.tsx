"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { MINERAL_GRADES } from "@/data/grades";
import { INDUSTRIES } from "@/data/industries";
import { PACKING_OPTIONS, QUANTITY_OPTIONS } from "@/data/inquiry";
import { inquirySchema, InquiryFormData } from "@/lib/validation";

export function QuoteConfigurator() {
  const searchParams = useSearchParams();
  const initialGrade =
    searchParams.get("grade") ?? MINERAL_GRADES[0].name;
  const initialIndustry =
    searchParams.get("industry") ?? INDUSTRIES[0].name;

  const [confirmedData, setConfirmedData] = useState<{
    referenceId: string;
    payload: InquiryFormData;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      enquiryType: "Bulk RFQ",
      grade: initialGrade,
      industry: initialIndustry,
      quantityMt: QUANTITY_OPTIONS[2],
      packingRequirements: PACKING_OPTIONS[0],
    },
  });

  const watched = useWatch({ control });
  const selectedGradeName = watched.grade ?? initialGrade;
  const selectedIndustryName = watched.industry ?? initialIndustry;
  const selectedQuantity = watched.quantityMt ?? QUANTITY_OPTIONS[2];
  const selectedPacking = watched.packingRequirements ?? PACKING_OPTIONS[0];
  const deliveryLocation = watched.deliveryLocation;

  const matchedGrade =
    MINERAL_GRADES.find((g) => g.name === selectedGradeName) ?? MINERAL_GRADES[0];

  const onSubmit = async (data: InquiryFormData) => {
    setServerError(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error ?? "Please verify the form fields.");
        return;
      }
      setConfirmedData({
        referenceId: json.referenceId ?? "CGR-RFQ-CONFIRMED",
        payload: json.data ?? data,
      });
    } catch {
      setServerError("Network error submitting RFQ. Please retry or contact our AP & TG desk.");
    }
  };

  if (confirmedData) {
    return (
      <div className="border border-[#4ADE80]/35 bg-[#0B1426] p-8 text-[#F2F4F8] sm:p-10">
        <div className="flex items-center gap-3 text-[#4ADE80]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.16em]">
            RFQ Dossier Registered
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#F2F4F8]">
          Thank you, {confirmedData.payload.fullName}.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA9BE]">
          Your bulk quotation request has been assigned reference{" "}
          <strong className="font-mono text-[#D4C5A9]">
            {confirmedData.referenceId}
          </strong>
          . Our AP &amp; TG commercial desk will respond with ex-mine / FOB pricing
          and Certificate of Analysis documentation.
        </p>

        <div className="mt-6 grid gap-4 border border-[rgba(218,228,245,0.14)] bg-[#050A14] p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
              Selected Grade
            </div>
            <div className="mt-1 text-sm font-semibold text-[#F2F4F8]">
              {confirmedData.payload.grade}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
              Sector
            </div>
            <div className="mt-1 text-sm font-semibold text-[#F2F4F8]">
              {confirmedData.payload.industry}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
              Volume Tier
            </div>
            <div className="mt-1 text-sm font-semibold text-[#F2F4F8]">
              {confirmedData.payload.quantityMt}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
              Packing
            </div>
            <div className="mt-1 text-sm font-semibold text-[#F2F4F8]">
              {confirmedData.payload.packingRequirements}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmedData(null)}
          className="mt-6 rounded-sm bg-[#F2F4F8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#050A14] hover:bg-[#D4C5A9]"
        >
          Configure Another RFQ
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Mobile Compact Live Spec Pill above the form */}
      <div className="flex items-center justify-between gap-3 rounded-sm border border-[rgba(218,228,245,0.14)] bg-[#081121] px-4 py-3 lg:hidden">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#DF8448]">
            Active RFQ Spec
          </div>
          <div className="truncate font-display text-sm font-semibold text-[#F2F4F8]">
            {matchedGrade.code} • {selectedQuantity}
          </div>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-[#F5AE7C]">
          27–32% Al₂O₃
        </span>
      </div>

      {/* Left 7 Cols: Guided Procurement Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-5 sm:p-8 lg:col-span-7"
        noValidate
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
            01 / Grade &amp; Volume Selection
          </span>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rfq-grade"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Sericite Grade
              </label>
              <select
                id="rfq-grade"
                {...register("grade")}
                className="mt-1.5 h-12 w-full truncate rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3 text-base text-[#F2F4F8] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              >
                {MINERAL_GRADES.map((g) => (
                  <option key={g.id} value={g.name}>
                    {g.code} — {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rfq-industry"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Target Application Sector
              </label>
              <select
                id="rfq-industry"
                {...register("industry")}
                className="mt-1.5 h-12 w-full truncate rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3 text-base text-[#F2F4F8] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.id} value={ind.name}>
                    {ind.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rfq-quantity"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Estimated Tonnage
              </label>
              <select
                id="rfq-quantity"
                {...register("quantityMt")}
                className="mt-1.5 h-12 w-full truncate rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3 text-base text-[#F2F4F8] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              >
                {QUANTITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rfq-packing"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Packing Format
              </label>
              <select
                id="rfq-packing"
                {...register("packingRequirements")}
                className="mt-1.5 h-12 w-full truncate rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3 text-base text-[#F2F4F8] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              >
                {PACKING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-[rgba(218,228,245,0.12)] pt-6">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#DF8448]">
            02 / Buyer &amp; Delivery Coordinates
          </span>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rfq-fullName"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Full Name *
              </label>
              <input
                id="rfq-fullName"
                type="text"
                {...register("fullName")}
                className="mt-1.5 h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
                placeholder="Procurement Officer / Chemist"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#F5AE7C]">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="rfq-companyName"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Company Name *
              </label>
              <input
                id="rfq-companyName"
                type="text"
                {...register("companyName")}
                className="mt-1.5 h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
                placeholder="Manufacturing entity"
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-[#F5AE7C]">
                  {errors.companyName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="rfq-email"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Business Email *
              </label>
              <input
                id="rfq-email"
                type="email"
                {...register("email")}
                className="mt-1.5 h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
                placeholder="purchasing@company.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#F5AE7C]">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="rfq-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
              >
                Phone / WhatsApp
              </label>
              <input
                id="rfq-phone"
                type="tel"
                {...register("phone")}
                className="mt-1.5 h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
                placeholder="+91 98486 00000"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[#F5AE7C]">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="rfq-delivery"
              className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
            >
              Delivery Destination / Port (Incoterms)
            </label>
            <input
              id="rfq-delivery"
              type="text"
              {...register("deliveryLocation")}
              className="mt-1.5 h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              placeholder="e.g., Morbi Plant / Mundra Port FOB / Ex-Works AP & TG"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="rfq-notes"
              className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA9BE]"
            >
              Mesh Tolerance / Special Specifications
            </label>
            <textarea
              id="rfq-notes"
              rows={3}
              {...register("notes")}
              className="mt-1.5 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-3.5 py-2.5 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
              placeholder="Custom mesh targets (e.g. 500 mesh / 1250 mesh), moisture ceilings, or lab pouch dispatch address..."
            />
          </div>
        </div>

        {serverError && (
          <div className="rounded-sm border border-[#DF8448]/40 bg-[#DF8448]/15 p-3 text-xs text-[#F5AE7C]">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#050A14] transition-colors active:bg-[#EA8E54] hover:bg-[#EA8E54] disabled:opacity-60"
        >
          {isSubmitting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          <span>
            {isSubmitting ? "Submitting RFQ Dossier..." : "Submit Bulk RFQ"}
          </span>
        </button>
      </form>

      {/* Right 5 Cols: Live RFQ Specification Dossier */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 border border-[rgba(218,228,245,0.16)] bg-[#081121] p-6 text-[#F2F4F8] sm:p-8">
          <div className="flex items-center justify-between border-b border-[rgba(218,228,245,0.12)] pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4C5A9]">
              Live RFQ Specification Dossier
            </span>
            <ShieldCheck
              className="h-4 w-4 text-[#D4C5A9]"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6C7A91]">
                Selected Material Fraction
              </div>
              <div className="mt-1 font-display text-xl font-semibold text-[#F2F4F8]">
                {matchedGrade.code} — {matchedGrade.name}
              </div>
              <div className="mt-1 font-mono text-xs text-[#D4C5A9]">
                {matchedGrade.moistureSpec} • {matchedGrade.sizeComparisonNote}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-[rgba(218,228,245,0.12)] py-4">
              <div>
                <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                  Sector
                </div>
                <div className="mt-1 text-xs font-medium text-[#F2F4F8]">
                  {selectedIndustryName || "Not selected"}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                  Volume Tier
                </div>
                <div className="mt-1 text-xs font-medium text-[#F2F4F8]">
                  {selectedQuantity || "TBD"}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                  Packing
                </div>
                <div className="mt-1 text-xs font-medium text-[#F2F4F8]">
                  {selectedPacking || "TBD"}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-[#6C7A91]">
                  Destination
                </div>
                <div className="mt-1 text-xs font-medium text-[#F2F4F8]">
                  {deliveryLocation || "Ex-Mine / Custom"}
                </div>
              </div>
            </div>

            {/* Baseline Chemical Guarantee */}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6C7A91]">
                Verified Deposit Baseline (GSI / LUCID NABL)
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14] p-3">
                  <div className="font-mono text-[10px] text-[#D4C5A9]">SiO₂</div>
                  <div className="mt-1 font-mono text-sm font-semibold">
                    46–62%
                  </div>
                </div>
                <div className="rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14] p-3">
                  <div className="font-mono text-[10px] text-[#D4C5A9]">Al₂O₃</div>
                  <div className="mt-1 font-mono text-sm font-semibold">
                    27–32%
                  </div>
                </div>
                <div className="rounded-sm border border-[rgba(218,228,245,0.12)] bg-[#050A14] p-3">
                  <div className="font-mono text-[10px] text-[#D4C5A9]">K₂O</div>
                  <div className="mt-1 font-mono text-sm font-semibold">
                    5–9%
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[rgba(218,228,245,0.12)] pt-4 text-xs text-[#9CA9BE]">
              Direct Trade Desk:{" "}
              <a
                href={COMPANY.phones[0].href}
                className="font-mono text-[#F2F4F8] underline"
              >
                {COMPANY.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
