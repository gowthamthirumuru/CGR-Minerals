/**
 * Typed environment variable accessors.
 * Server-only secrets must only be read in Server Components or Route Handlers.
 */

const DEFAULT_SITE_URL = "https://cgrminerals.com";

/** Resolves the canonical public origin for metadata, sitemaps, and robots. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

/** Resolves Resend email dispatch settings when configured on the server. */
export function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const isConfigured = Boolean(apiKey && apiKey !== "re_your_api_key_here");

  return {
    isConfigured,
    apiKey: isConfigured ? apiKey! : null,
    fromEmail:
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "CGR Minerals Desk <quotes@cgrminerals.com>",
    toEmail: process.env.INQUIRY_TO_EMAIL?.trim() || "info@cgrminerals.com",
  };
}
