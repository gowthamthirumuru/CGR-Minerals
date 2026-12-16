import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/shared";
import { LabAssayDashboard } from "@/components/domain/LabAssayDashboard";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Quality & Lab Assay Portal",
  description:
    "Verify CGR Minerals Sericite chemical assay results certified by Geological Survey of India (GSI), LUCID Laboratories (NABL ISO/IEC 17025), and NRDCS.",
};

export default function QualityLabPage() {
  return (
    <main className="bg-[#050A14] text-[#F2F4F8]">
      {/* Animated Laboratory Analysis Banner */}
      <PageHeroBanner
        eyebrow={`${COMPANY.operatingEntity} • Tri-Lab Verification`}
        title="Quality &"
        accentTitle="Laboratory"
        imageSrc={ASSET_MANIFEST.headers.qualityLab}
        imageAlt="Dark mineralogical laboratory bench testing CGR Minerals Sericite powder, chips, and raw rock veins"
      />

      <LabAssayDashboard />

      {/* Consistent Closing Inquiry Band */}
      <CtaClosingBand />
    </main>
  );
}
