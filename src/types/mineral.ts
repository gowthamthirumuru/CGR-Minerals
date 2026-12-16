/** Processing circuit stages for Sericite mineral grades. */
export type CircuitCategory = "crushing" | "milling" | "micronizing" | "formulation";

/** Calibrated industrial Sericite product fraction. */
export interface MineralGrade {
  id: string;
  code: string;
  name: string;
  sizeLabel: string;
  shortTag: string;
  processingStage: string;
  circuitCategory: CircuitCategory;
  sizeComparisonNote: string;
  buyerPersona: string;
  image: string;
  description: string;
  targetEquipment: string;
  applications: string[];
  dispatchFormats: string[];
  moistureSpec: string;
  relatedIndustryIds: string[];
}

/** Editorial product narrative copy for grade detail pages. */
export interface GradeNarrative {
  headlineSummary: string;
  storyParagraph: string;
}

/** Technical metric row associated with an industry application. */
export interface TechnicalProperty {
  label: string;
  value: string;
  detail: string;
}

/** Industrial application sector profile served by CGR Minerals. */
export interface IndustryApplication {
  id: string;
  index: string;
  name: string;
  shortName: string;
  image: string;
  tagline: string;
  functionalRole: string;
  overview: string;
  benefits: string[];
  recommendedGrade: string;
  keyChemicalDriver: string;
  technicalProperties: TechnicalProperty[];
  matchingGradeIds: string[];
}

/** Major chemical oxide assay range item. */
export interface ChemicalAssayItem {
  symbol: string;
  name: string;
  range: string;
  minVal: number;
  maxVal: number;
  unit: string;
  role: string;
  highlight?: boolean;
}

/** Tri-laboratory verified oxide assay comparison row. */
export interface VerifiedOxideAssay {
  symbol: string;
  name: string;
  typicalRange: string;
  gsiAssay: string;
  lucidAssay: string;
  nrdcsAssay: string;
  testMethod: string;
  industrialRole: string;
  isMajor?: boolean;
}

/** Trace element compliance benchmark entry. */
export interface TraceElementItem {
  element: string;
  name: string;
  gsiAssayPpm: string;
  typicalBaselinePpm: string;
  complianceRole: string;
}
