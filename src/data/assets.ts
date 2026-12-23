/**
 * Central Asset Manifest for CGR Minerals
 * ---------------------------------------------------------------------------
 * All gallery, grade, industry, and site photography assets have been mapped
 * here from `public/`.
 */
export const USE_WIREFRAME_PLACEHOLDERS = false;

export const ASSET_MANIFEST = {
  parallaxHero: {
    sky: "/images/parallax/01-sky-backdrop.png",
    farMountains: encodeURI("/images/parallax/bgremoved mountains.png"),
    midQuarry: "/images/parallax/03-mid-quarry-empty.png",
    monolith: "/images/parallax/04-sericite-monolith.png",
    foreground: "/images/parallax/05-foreground-rubble.png",
    crescentMoon: encodeURI("/images/Realistic Crescent Moon Cutout.png"),
  },
  logo: {
    customSvgPath: null as string | null,
    rasterPath: "/images/cgr minerals logo.jpeg",
    cardPath: "/images/cgr minerals card.jpeg",
    placeholderLabel: "CGR MINERALS",
  },
  heroVideo: {
    mp4: "/videos/sericite-industries.mp4",
    poster: "/images/hero-poster.webp",
    placeholderLabel: "Hero Multi-Industry Sericite Showcase Video (16:9)",
  },
  travertineStillLife: {
    src: encodeURI("/images/new industries/Mineral Still Life on Travertine.png"),
    alt: "Natural lamellar Sericite mica sheets, raw mineral lumps, and fine micronized powder arranged on sunlit travertine stone",
  },
  spaVanity: {
    src: encodeURI("/images/new industries/Sunlit Marble Spa Vanity.png"),
    alt: "Sunlit travertine and marble mineral beauty formulations crafted with natural silky Sericite",
  },
  quarry: {
    src: "/images/twilight-quarry-face.webp",
    alt: "CGR Minerals captive Sericite mine quarry in AP & TG, India",
    placeholderLabel: "Captive Sericite Mine / Quarry Site Photo (16:10)",
  },
  aboutYard: {
    src: "/gallery/images/bnr-007-dressed-mine-blocks.webp",
    alt: "CGR Minerals dressed natural Sericite blocks and captive mine specimens",
    placeholderLabel: "Mine Stockyard & Screening Plant Photo (16:9)",
  },
  logisticsDispatch: {
    src: "/images/twilight-dispatch-hub.webp",
    alt: "CGR Minerals bulk loading and FIBC jumbo bag dispatch bay",
    placeholderLabel: "Bulk Loading & FIBC Dispatch Yard Photo (16:10)",
  },
  headers: {
    about: "/images/headers/about-header.webp",
    products: "/images/headers/products-header.webp",
    industries: "/images/hero-poster.webp",
    qualityLab: "/images/headers/lab-header.webp",
    gallery: "/gallery/images/bnr-007-dressed-mine-blocks.webp",
    contact: "/images/twilight-dispatch-hub.webp",
  },
  grades: {
    "50mm-lumps": "/gallery/images/bnr-004-50mm-quarry-lumps.webp",
    "20mm-chips": "/gallery/posters/bnr-013-screened-chips-poster.webp",
    "3-8mm-granules": "/gallery/posters/bnr-015-3-8mm-granules-poster.webp",
    "sericite-powder": "/gallery/posters/bnr-018-powder-packets-poster.webp",
  },
  gradesStudio: {
    "50mm-lumps": "/images/grades/grade-50mm.webp",
    "20mm-chips": "/images/grades/grade-20mm.webp",
    "3-8mm-granules": "/images/grades/grade-3-8mm.webp",
    "sericite-powder": "/images/grades/grade-powder.webp",
  },
  industries: {
    "paints-coatings": "/images/industries/paints-coatings.webp",
    "ceramics-tiles": "/images/industries/ceramics-tiles.webp",
    "plastics-polymers": "/images/industries/plastics-polymers.webp",
    "rubber-elastomers": "/images/industries/rubber-elastomers.webp",
    "cosmetics-care": "/images/industries/cosmetics-care.webp",
    "welding-electrodes": "/images/industries/welding-electrodes.webp",
    "construction-putty": "/images/industries/construction-putty.webp",
    "refractories-foundry": "/images/industries/refractories-foundry.webp",
  },
} as const;
