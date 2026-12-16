import { HeroCinemaStage } from "@/components/home/HeroCinemaStage";
import { MineralOriginSpread } from "@/components/home/MineralOriginSpread";
import { GradeSpectrumVault } from "@/components/home/GradeSpectrumVault";
import { LabVerificationPreview } from "@/components/home/LabVerificationPreview";
import { IndustryIndexShowcase } from "@/components/home/IndustryIndexShowcase";
import { LogisticsDispatchBand } from "@/components/home/LogisticsDispatchBand";
import { CtaClosingBand } from "@/components/home/CtaClosingBand";

export default function HomePage() {
  return (
    <main>
      <HeroCinemaStage />
      <MineralOriginSpread />
      <GradeSpectrumVault />
      <LabVerificationPreview />
      <IndustryIndexShowcase />
      <LogisticsDispatchBand />
      <CtaClosingBand />
    </main>
  );
}
