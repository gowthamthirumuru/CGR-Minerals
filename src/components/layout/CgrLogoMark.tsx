import { cn } from "@/lib/utils";

interface CgrLogoMarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Geometric SVG Seal honoring CGR Minerals' circular emblem (`#1D2B3A` Basalt & `#9C5123` Ochre).
 * Use `tone="light"` on Travertine surfaces and `tone="dark"` on Obsidian surfaces.
 */
export function CgrLogoMark({
  tone = "light",
  size = "md",
  className,
}: CgrLogoMarkProps) {
  const dimensions =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-14 w-14" : "h-10 w-10";
  const ringColor = tone === "dark" ? "#C97A4A" : "#9C5123";
  const cgrInk = tone === "dark" ? "#F5F2EC" : "#1D2B3A";
  const bgFill = tone === "dark" ? "#141A21" : "#FAF8F4";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(dimensions, "shrink-0", className)}
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="55"
        fill={bgFill}
        stroke={ringColor}
        strokeWidth="4.5"
      />
      <text
        x="60"
        y="59"
        textAnchor="middle"
        fill={cgrInk}
        fontSize="31"
        fontWeight="800"
        letterSpacing="-1.5"
        fontFamily="var(--font-plus-jakarta), sans-serif"
      >
        CGR
      </text>
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill={ringColor}
        fontSize="12.5"
        fontWeight="700"
        letterSpacing="2.4"
        fontFamily="var(--font-plus-jakarta), sans-serif"
      >
        MINERALS
      </text>
      <line
        x1="28"
        y1="82.5"
        x2="92"
        y2="82.5"
        stroke={ringColor}
        strokeWidth="1.75"
      />
      <text
        x="60"
        y="93"
        textAnchor="middle"
        fill={cgrInk}
        opacity="0.72"
        fontSize="5"
        fontWeight="600"
        letterSpacing="0.8"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        SERICITE MINES
      </text>
    </svg>
  );
}
