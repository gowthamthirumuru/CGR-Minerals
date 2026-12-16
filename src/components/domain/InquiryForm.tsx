"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { MINERAL_GRADES } from "@/data/grades";
import { ENQUIRY_TYPES } from "@/data/inquiry";
import { inquirySchema, InquiryFormData } from "@/lib/validation";

const inputClass =
  "h-12 w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-4 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm";

export function InquiryForm() {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      enquiryType: "",
      grade: "",
    },
  });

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
        setServerError(json.error ?? "Unable to submit inquiry.");
        return;
      }
      setSubmittedRef(json.referenceId ?? "CGR-INQ-VERIFIED");
      reset();
    } catch {
      setServerError(
        "Network error while sending inquiry. Please try calling directly."
      );
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-md border border-[#4ADE80]/30 bg-[#0B1426] p-8 text-center text-[#F2F4F8] sm:p-10">
        <CheckCircle2
          className="mx-auto h-9 w-9 text-[#4ADE80]"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-display text-2xl font-semibold text-[#F2F4F8]">
          Enquiry Registered
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#9CA9BE]">
          Reference ID:{" "}
          <span className="font-mono font-semibold text-[#F2F4F8]">
            {submittedRef}
          </span>
          . Our AP &amp; TG dispatch desk will respond shortly with grade
          availability and assay documentation.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="mt-6 min-h-[44px] rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#050A14] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F2F4F8] hover:border-[#DF8448]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-md border border-[rgba(218,228,245,0.14)] bg-[#0B1426] p-5 sm:p-10"
      noValidate
    >
      <div>
        <input
          id="contact-fullName"
          type="text"
          aria-label="Full name"
          {...register("fullName")}
          className={inputClass}
          placeholder="Full name*"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-[#F5AE7C]">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <input
          id="contact-companyName"
          type="text"
          aria-label="Company name"
          {...register("companyName")}
          className={inputClass}
          placeholder="Company name*"
        />
        {errors.companyName && (
          <p className="mt-1 text-xs text-[#F5AE7C]">
            {errors.companyName.message}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input
            id="contact-email"
            type="email"
            aria-label="Email address"
            {...register("email")}
            className={inputClass}
            placeholder="Email Address*"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#F5AE7C]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <input
            id="contact-phone"
            type="tel"
            aria-label="Phone or WhatsApp"
            {...register("phone")}
            className={inputClass}
            placeholder="Phone / WhatsApp (Optional)"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#F5AE7C]">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <select
          id="contact-enquiryType"
          aria-label="Enquiry Type"
          {...register("enquiryType")}
          className={inputClass}
        >
          <option value="">Enquiry Type — Please choose an option</option>
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <select
          id="contact-grade"
          aria-label="Product or Grade"
          {...register("grade")}
          className={inputClass}
        >
          <option value="">Product / Grade — Please choose an option</option>
          {MINERAL_GRADES.map((g) => (
            <option key={g.id} value={`${g.code} — ${g.name}`}>
              {g.code} — {g.name} ({g.sizeLabel})
            </option>
          ))}
          <option value="Multiple Grades / Custom Sizing">
            Multiple Grades / Custom Sizing
          </option>
        </select>
      </div>

      <div>
        <textarea
          id="contact-notes"
          rows={4}
          aria-label="Describe your enquiry"
          {...register("notes")}
          className="w-full rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#050A14] px-4 py-3 text-base text-[#F2F4F8] placeholder:text-[#6C7A91] focus:border-[#DF8448] focus:outline-none sm:text-sm"
          placeholder="Describe your enquiry*"
        />
        {errors.notes && (
          <p className="mt-1 text-xs text-[#F5AE7C]">{errors.notes.message}</p>
        )}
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
        <span>{isSubmitting ? "Sending..." : "Send Enquiry"}</span>
      </button>
    </form>
  );
}
