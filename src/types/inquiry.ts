import type { InquiryFormData } from "@/lib/validation";

/** Successful response returned by `POST /api/inquiry`. */
export interface InquirySubmissionResult {
  ok: true;
  referenceId: string;
  data: InquiryFormData;
  emailDispatched: boolean;
}

/** Error payload returned by `POST /api/inquiry`. */
export interface InquiryApiError {
  error: string;
  issues?: unknown;
}
