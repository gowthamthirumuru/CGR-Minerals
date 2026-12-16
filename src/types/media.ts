/** Filter category for specimen gallery items. */
export type GalleryCategory =
  | "all"
  | "lumps"
  | "granules"
  | "powder"
  | "specimens"
  | "assay";

/** Supported media format in the gallery archive. */
export type GalleryMediaType = "image" | "video";

/** Specimen photo or video entry in the media gallery. */
export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  type: GalleryMediaType;
  src: string;
  poster?: string;
  aspectRatio: string;
  spec: string;
  description: string;
  duration?: string;
  tags: string[];
  inquiryGrade?: string;
}

/** Filter pill metadata for the gallery archive view. */
export interface GalleryFilterTab {
  id: string;
  label: string;
  count: number;
}

/** Specimen badge displayed on hero cinema scenes. */
export interface MineralBadge {
  name: string;
  imageSrc: string;
  alt: string;
}

/** Motion choreography preset for hero cinema backdrops. */
export type HeroMotion = "zoom-in" | "zoom-out" | "pan-right" | "pan-left";

/** Full-bleed hero showcase slide definition. */
export interface HeroScene {
  id: number;
  filename: string;
  src: string;
  numberDisplay: string;
  scriptText: string;
  pillText: string;
  sectorTitle: string;
  focalTagline: string;
  alt: string;
  pointerAlignment: "left" | "right" | "center-right";
  pointerTarget: {
    x: number;
    y: number;
  };
  mineralBadges: MineralBadge[];
  motionType: HeroMotion;
  transformOrigin: string;
}
