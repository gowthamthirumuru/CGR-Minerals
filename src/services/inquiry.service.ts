import { getResendConfig } from "@/config/env";
import type { InquiryFormData } from "@/lib/validation";
import type { InquirySubmissionResult } from "@/types";

/** Generates a deterministic-prefix inquiry tracking reference ID. */
export function generateInquiryReferenceId(): string {
  return `CGR-${Date.now().toString(36).toUpperCase()}`;
}

function formatInquiryEmailBody(
  referenceId: string,
  data: InquiryFormData
): string {
  return [
    `Reference: ${referenceId}`,
    `Type: ${data.enquiryType || "Inquiry"}`,
    `Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "N/A"}`,
    `Grade: ${data.grade || "N/A"}`,
    `Industry: ${data.industry || "N/A"}`,
    `Quantity: ${data.quantityMt || "N/A"}`,
    `Packing: ${data.packingRequirements || "N/A"}`,
    `Delivery: ${data.deliveryLocation || "N/A"}`,
    `Notes: ${data.notes || "N/A"}`,
  ].join("\n");
}

/**
 * Dispatches an inquiry notification via Resend when credentials are configured.
 * Non-blocking by design so trade inquiries register even without an active mail relay.
 */
async function dispatchInquiryEmail(
  referenceId: string,
  data: InquiryFormData
): Promise<boolean> {
  const resend = getResendConfig();
  if (!resend.isConfigured || !resend.apiKey) {
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resend.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resend.fromEmail,
        to: [resend.toEmail],
        subject: `[${referenceId}] New Sericite Inquiry — ${data.companyName}`,
        text: formatInquiryEmailBody(referenceId, data),
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Registers a validated inquiry and optionally relays it to the sales desk. */
export async function processInquirySubmission(
  data: InquiryFormData
): Promise<InquirySubmissionResult> {
  const referenceId = generateInquiryReferenceId();
  const emailDispatched = await dispatchInquiryEmail(referenceId, data);

  return {
    ok: true,
    referenceId,
    data,
    emailDispatched,
  };
}
