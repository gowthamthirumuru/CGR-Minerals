export const COMPANY = {
  name: "CGR MINERALS",
  operatingEntity: "CGR Minerals",
  legalTitle: "CGR Minerals — Industrial Sericite Mines & Bulk Supply",
  country: "India",
  region: "AP & TG (Andhra Pradesh & Telangana)",
  coordinates: "AP & TG Mineral Belt, India",
  address: "Andhra Pradesh & Telangana (AP & TG), India",
  tagline: "Direct Mine-to-Industry Sericite Supply at Scale",
  sealTagline: "Powering Progress From Earth's Resources",
  reservesDisplay: "10 Lakh MT+",
  reservesNumeric: "1,000,000+ MT",
  mineralType: "Natural Sericite (KAl₂(AlSi₃O₁₀)(OH)₂)",
  phones: [
    {
      label: "Primary Dispatch",
      display: "+91 98486 21144",
      raw: "919848621144",
      href: "tel:+919848621144",
      whatsappHref:
        "https://wa.me/919848621144?text=Hello%20CGR%20Minerals%2C%20I%20am%20interested%20in%20bulk%20Sericite%20mineral%20supply.",
    },
    {
      label: "Operations Desk",
      display: "+91 98485 21144",
      raw: "919848521144",
      href: "tel:+919848521144",
      whatsappHref:
        "https://wa.me/919848521144?text=Hello%20CGR%20Minerals%2C%20I%20would%20like%20to%20request%20Sericite%20grade%20specifications.",
    },
    {
      label: "Regional Office",
      display: "08558 221144",
      raw: "08558221144",
      href: "tel:+918558221144",
      whatsappHref:
        "https://wa.me/919848621144?text=Hello%20CGR%20Minerals%2C%20connecting%20regarding%20bulk%20Sericite%20orders.",
    },
  ],
  email: "info@cgrminerals.com",
  secondaryEmails: [] as string[],
  emailHref:
    "mailto:info@cgrminerals.com?subject=Bulk%20Sericite%20Mineral%20Inquiry%20-%20CGR%20Minerals",
  milestones: [
    {
      id: "reserves",
      icon: "mountain",
      value: "10 Lakh MT+",
      label: "Proven Sericite Reserves",
    },
    {
      id: "lumps",
      icon: "layers",
      value: "50 mm",
      label: "Primary Rock Lumps",
    },
    {
      id: "chips",
      icon: "boxes",
      value: "20 mm",
      label: "Screened Aggregates",
    },
    {
      id: "granules",
      icon: "filter",
      value: "3–8 mm",
      label: "Graded Crushed Granules",
    },
    {
      id: "powder",
      icon: "sparkles",
      value: "300–1250#",
      label: "Fine Lamellar Sericite",
    },
    {
      id: "silica",
      icon: "flask",
      value: "46–62%",
      label: "SiO₂ Verified Silica",
    },
    {
      id: "alumina",
      icon: "shield",
      value: "27–32%",
      label: "Al₂O₃ High Alumina",
    },
    {
      id: "potassium",
      icon: "flame",
      value: "5–9%",
      label: "K₂O Potassium Oxide",
    },
  ],
} as const;
