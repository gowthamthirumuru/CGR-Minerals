import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { getSiteUrl } from "./env";

/** Canonical site-wide metadata defaults for App Router pages. */
export const SITE_METADATA: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${COMPANY.name} | Industrial Sericite Mines & Bulk Supply`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Direct mine-to-industry natural Sericite (KAl₂(AlSi₃O₁₀)(OH)₂) supplier in Andhra Pradesh & Telangana (AP & TG), India. 10 Lakh MT+ captive reserves across 50 mm lumps, 20 mm chips, 3–8 mm granules, and micronized powder.",
  keywords: [
    "Sericite",
    "Industrial Sericite India",
    "CGR Minerals",
    "Lamellar Mica",
    "AP & TG Sericite Mine",
    "Cosmetic Sericite Powder",
    "Ceramic Flux Sericite",
    "Welding Electrode Sericite",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Industrial Sericite Mines & Bulk Supply`,
    description:
      "10 Lakh MT+ captive natural Sericite reserves in AP & TG, India. Certified by GSI, LUCID (NABL), and NRDCS.",
    images: [
      {
        url: "/images/headers/about-header.webp",
        width: 1672,
        height: 941,
        alt: "CGR Minerals — Captive Twilight Sericite Quarry Reserves in AP & TG",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Industrial Sericite Mines & Bulk Supply`,
    description:
      "Direct mine-to-industry natural Sericite reserves in Andhra Pradesh & Telangana, India.",
    images: ["/images/headers/about-header.webp"],
  },
};
