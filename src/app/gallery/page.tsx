import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/shared";
import { GalleryArchiveClient } from "@/components/domain/GalleryArchiveClient";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Media Gallery & Specimens",
  description:
    "Browse specimen photos and quarry inspection videos from CGR Minerals across 300 mm boulders, 50 mm lumps, 3–8 mm granules, and micronized Sericite powder.",
};

export default function GalleryPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Header Banner Matching /about, /products, /industries, /quality-lab */}
      <PageHeroBanner
        eyebrow={`${COMPANY.operatingEntity} • Quarry & Stockyard Media`}
        title="Media"
        accentTitle="Gallery"
        imageSrc={ASSET_MANIFEST.headers.gallery}
        imageAlt="CGR Minerals dressed Sericite mineral blocks at the captive quarry"
      />

      {/* Simple Centered Pill Filter + 2-Col Mobile / 4-Col Desktop Grid */}
      <section className="bg-[#050A14] py-10 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <GalleryArchiveClient />
        </div>
      </section>

      <CtaClosingBand />
    </main>
  );
}
