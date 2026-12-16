import type { CircuitCategory, GradeNarrative, MineralGrade } from "@/types";

export type { CircuitCategory, GradeNarrative, MineralGrade };

export const GRADE_NARRATIVES: Record<string, GradeNarrative> = {
  "50mm-lumps": {
    headlineSummary:
      "Clean, hand-sorted run-of-mine Sericite rock lumps built for heavy crushing and captive milling lines.",
    storyParagraph:
      "50 mm Rock Lumps represent our primary, direct-from-bench Sericite grade. Each batch is selectively extracted from pure AP & TG seams and manually sorted to remove clay, soil, and iron-stained rock before loading. Plants that run their own jaw crushers, ball mills, or rotary kilns prefer this cut because it travels in economical bulk loads with low natural moisture (< 1.5%), giving you raw high-alumina feedstock (27–32% Al₂O₃) that preserves natural flaky mica structure throughout your processing line.",
  },
  "20mm-chips": {
    headlineSummary:
      "Uniformly crushed and screened ~20 mm Sericite aggregates sized for fast ball-mill charging.",
    storyParagraph:
      "20 mm Screened Aggregates take the heavy primary crushing work off your plant floor. By reducing raw Sericite lumps to a steady ~20 mm fraction through controlled secondary crushing and rotary screening, this grade feeds directly into ball mills, impact crushers, and ceramic slip mixers. Buyers gain faster grinding cycle times, lower power and liner wear on milling equipment, and consistent silica-alumina chemistry (46–62% SiO₂, 27–32% Al₂O₃) across every truckload.",
  },
  "3-8mm-granules": {
    headlineSummary:
      "Tightly sieved 3–8 mm crystalline granules engineered for steady feeding into fine micronizers.",
    storyParagraph:
      "3–8 mm Graded Granules are precision-calibrated for plants operating air-classifier mills, Raymond mills, jet mills, or flux coating lines where erratic chunk sizes stall feeders. Tight rotary screening produces clean, dry (< 1.0% moisture), free-flowing crystalline chips with minimal dust loss. Whether micronized down to ultra-fine powder grades or blended directly into welding electrode flux and architectural plasters, this cut keeps automated feed rates stable and output quality predictable.",
  },
  "sericite-powder": {
    headlineSummary:
      "Ready-to-blend fine platy Sericite powder retaining natural silky slip and chemical inertness.",
    storyParagraph:
      "Sericite Powder is our finished micronized grade, milled carefully from verified high-alumina ore so the mineral's natural microscopic platy platelets remain intact rather than shattered. Formulators across architectural paints, engineering plastics, industrial rubber, wall putty, and clean-label cosmetics rely on its silky texture, UV barrier reinforcement, crack-bridging strength, and low ferric oxide (1–2.5% Fe₂O₃) brightness. Supplied dry (< 0.8% moisture) in moisture-lined bags, it blends cleanly straight into production mixers.",
  },
};

export const MINERAL_GRADES: MineralGrade[] = [
  {
    id: "50mm-lumps",
    code: "CGR-S50",
    name: "50 mm Rock Lumps",
    sizeLabel: "50 mm",
    shortTag: "Primary Crushed Run-of-Mine",
    processingStage: "Primary Quarry Feed",
    circuitCategory: "crushing",
    sizeComparisonNote: "Nominal ~50 mm hand-sorted mineral lumps",
    buyerPersona: "Captive Grinding Plants, Refractories & Toll Crushers",
    image: "/gallery/images/bnr-004-50mm-quarry-lumps.webp",
    description:
      "Hand-sorted, primary-crushed sericite mineral rock lumps displaying natural lamellar cleavage and silky pearlescent luster. Engineered for high-throughput industrial crushing circuits.",
    targetEquipment: "Jaw Crushers, Cone Crushers, Heavy Ball Mills & Rotary Kilns",
    applications: [
      "Captive grinding & micronizing mineral plants",
      "Ceramic body blunging & stoneware slips",
      "Refractory brick & monolithics feedstock",
      "Export bulk cargo & toll-processing hubs",
    ],
    dispatchFormats: ["Loose Bulk Tippers (25–40 MT)", "Containerized Bulk", "1 MT FIBC Jumbo Bags"],
    moistureSpec: "< 1.5% Natural Quarry Moisture",
    relatedIndustryIds: ["refractories-foundry", "ceramics-tiles"],
  },
  {
    id: "20mm-chips",
    code: "CGR-S20",
    name: "20 mm Screened Aggregates",
    sizeLabel: "20 mm",
    shortTag: "Secondary Screened Feed",
    processingStage: "Secondary Sized Aggregate",
    circuitCategory: "milling",
    sizeComparisonNote: "Mechanically screened ~20 mm crushed mineral chips",
    buyerPersona: "Ball-Mill Operators, Tile Manufacturers & Pulverizing Units",
    image: "/gallery/posters/bnr-013-screened-chips-poster.webp",
    description:
      "Uniformly sized secondary-crushed sericite aggregates engineered for optimal ball-mill feed efficiency, faster throughput, and reduced primary crushing wear at buyer facilities.",
    targetEquipment: "Ball Mills, Impact Crushers, Roller Mills & Calcining Furnaces",
    applications: [
      "Direct ball-mill charging for ceramic tiles",
      "Mineral pulverizing plants producing 200–500 mesh",
      "High-alumina foundry & refractory mixes",
      "Consistent blended mineral batches",
    ],
    dispatchFormats: ["Bulk Dumpers & Trailers", "1,000 kg FIBC Jumbo Bags", "50 kg Woven HDPE Sacks"],
    moistureSpec: "< 1.2% Screened & Sun-Cured",
    relatedIndustryIds: ["ceramics-tiles", "refractories-foundry", "construction-putty"],
  },
  {
    id: "3-8mm-granules",
    code: "CGR-S08",
    name: "3–8 mm Graded Granules",
    sizeLabel: "3–8 mm",
    shortTag: "Precision Calibrated Feedstock",
    processingStage: "Calibrated Mill Feed",
    circuitCategory: "micronizing",
    sizeComparisonNote: "Tightly sieved 3–8 mm free-flowing crystalline granules",
    buyerPersona: "Raymond & Jet Micronizers, Welding Flux & Plaster Plants",
    image: "/gallery/posters/bnr-015-3-8mm-granules-poster.webp",
    description:
      "Tightly sieved 3–8 mm crystalline sericite chips delivering free-flowing feeding behavior into fine pulverizers, jet mills, and specialty flux coating lines with minimal fines loss.",
    targetEquipment: "Raymond Mills, Air-Classifier Mills, Jet Mills & Pin Mills",
    applications: [
      "High-efficiency ultra-fine micronizing feedstock",
      "Welding electrode dry flux formulation",
      "Textured architectural plaster & exterior coatings",
      "Polymer masterbatch compounding prep",
    ],
    dispatchFormats: ["1 MT FIBC Jumbo Bags", "50 kg Moisture-Lined HDPE Bags", "Bulk Covered Trucks"],
    moistureSpec: "< 1.0% Controlled Dry Feed",
    relatedIndustryIds: [
      "welding-electrodes",
      "paints-coatings",
      "plastics-polymers",
      "construction-putty",
    ],
  },
  {
    id: "sericite-powder",
    code: "CGR-SPW",
    name: "Sericite Powder",
    sizeLabel: "Fine Powder",
    shortTag: "Ready-to-Formulate Lamellar Mica",
    processingStage: "Finished Milled Mineral",
    circuitCategory: "formulation",
    sizeComparisonNote: "Fine Milled Powder (Custom Mesh on Request)",
    buyerPersona: "Paint, Polymer, Rubber, Putty & Cosmetic Formulators",
    image: "/gallery/posters/bnr-018-powder-packets-poster.webp",
    description:
      "Finely milled, high-aspect-ratio platy sericite powder preserving natural silky slip, chemical inertness, UV barrier resistance, and clean dispersion across industrial formulations.",
    targetEquipment: "High-Speed Dissolvers, Twin-Screw Extruders & Banbury Mixers",
    applications: [
      "Anti-corrosion paints, marine & exterior coatings",
      "Plastics, PVC pipes, PP/PE reinforcement",
      "Industrial rubber, hoses & automotive gaskets",
      "Wall putty, dry-mix mortars & cosmetic bases",
    ],
    dispatchFormats: ["25 kg / 50 kg Multi-Wall HDPE Bags", "1,000 kg / 1,250 kg Jumbo Bags", "Palletized Export Lots"],
    moistureSpec: "< 0.8% Precision Milled",
    relatedIndustryIds: [
      "paints-coatings",
      "plastics-polymers",
      "rubber-elastomers",
      "cosmetics-care",
      "construction-putty",
      "welding-electrodes",
    ],
  },
];
