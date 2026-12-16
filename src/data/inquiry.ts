/** Standard enquiry categories for the general contact form. */
export const ENQUIRY_TYPES = [
  "Bulk Supply Quote (MT / Container)",
  "Lab Evaluation Sample (500g / 1 kg)",
  "Technical Assay & TDS Verification",
  "Export Freight & Packing Schedule",
  "General Trade Inquiry",
] as const;

/** Bulk packaging formats available for dispatch. */
export const PACKING_OPTIONS = [
  "1,000 kg / 1,250 kg FIBC Jumbo Bags",
  "25 kg / 50 kg Multi-Wall HDPE Sacks",
  "Loose Bulk Tippers (25–40 MT)",
  "Containerized Export Bulk",
  "Lab Sample Pouch (1–5 kg Trial)",
] as const;

/** Commercial tonnage tiers for the RFQ configurator. */
export const QUANTITY_OPTIONS = [
  "Lab Evaluation Sample (1–5 kg)",
  "Trial Lot (5–20 MT)",
  "Standard Dispatch (25–100 MT)",
  "Monthly Contract (100–500 MT/mo)",
  "Annual Captive Supply (500+ MT/mo)",
] as const;
