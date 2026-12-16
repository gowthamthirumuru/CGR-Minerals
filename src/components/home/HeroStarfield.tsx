"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Star {
  xRatio: number;
  yDesktop: number;
  yMobile: number;
  radius: number;
  baseAlpha: number;
  glowRadius: number;
  spikeLength: number;
  rgb: readonly [number, number, number];
  phase: number;
  speed: number;
  shimmerAmp: number;
  desktopFade: number;
  mobileFade: number;
}

const STAR_PALETTE: readonly {
  rgb: readonly [number, number, number];
  weight: number;
}[] = [
  { rgb: [244, 248, 255], weight: 0.48 }, // Crisp starlight white
  { rgb: [188, 216, 255], weight: 0.26 }, // Cool sapphire-blue
  { rgb: [255, 232, 204], weight: 0.18 }, // Warm champagne ivory
  { rgb: [255, 206, 162], weight: 0.08 }, // Subtle copper-amber tint
];

function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickStarColor(rand: () => number): readonly [number, number, number] {
  const r = rand();
  let acc = 0;
  for (const entry of STAR_PALETTE) {
    acc += entry.weight;
    if (r <= acc) return entry.rgb;
  }
  return STAR_PALETTE[0].rgb;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildStarCatalog(count: number): Star[] {
  const rand = createSeededRng(20261218);
  const stars: Star[] = [];

  for (let i = 0; i < count; i++) {
    const xRatio = 0.03 + rand() * 0.94;
    const tY = Math.pow(rand(), 1.08);

    // Desktop: y = 0.02..0.34 (cleanly above horizon mountain ridges)
    const yDesktop = 0.02 + tY * 0.32;
    // Mobile portrait: mountains sit around y ~ 0.52-0.58, navbar is y ~ 0.07;
    // spread stars across the wide open sky from 0.08 down to 0.47
    const yMobile = 0.08 + tY * 0.39;

    const inDesktopTextBand =
      xRatio > 0.28 && xRatio < 0.72 && yDesktop > 0.18 && yDesktop < 0.31;
    const inMobileTextBand =
      xRatio > 0.16 && xRatio < 0.84 && yMobile > 0.17 && yMobile < 0.36;

    const roll = rand();
    let radius: number;
    let baseAlpha: number;
    let glowRadius: number;
    let spikeLength: number;
    let shimmerAmp: number;

    if (roll > 0.94) {
      // Sparse sharp optical beacon stars (~4 stars)
      radius = 0.95 + rand() * 0.28;
      baseAlpha = 0.72 + rand() * 0.14;
      glowRadius = 4.2 + rand() * 2.2;
      spikeLength = 4.5 + rand() * 2.8;
      shimmerAmp = 0.14 + rand() * 0.1;
    } else if (roll > 0.74) {
      // Delicate mid-magnitude pinpoint stars with tight crisp corona
      radius = 0.65 + rand() * 0.25;
      baseAlpha = 0.44 + rand() * 0.22;
      glowRadius = 2.4 + rand() * 1.4;
      spikeLength = 0;
      shimmerAmp = 0.16 + rand() * 0.14;
    } else {
      // Subtle faint background pinpoint stars
      radius = 0.38 + rand() * 0.28;
      baseAlpha = 0.22 + rand() * 0.22;
      glowRadius = 1.2 + rand() * 0.9;
      spikeLength = 0;
      shimmerAmp = 0.12 + rand() * 0.16;
    }

    // Smooth fade to zero above mountain silhouettes + subtle dimming behind text
    const desktopHorizon = 1 - smoothstep(0.24, 0.34, yDesktop);
    const mobileHorizon = 1 - smoothstep(0.37, 0.47, yMobile);
    const mobileNavbarTop = smoothstep(0.06, 0.11, yMobile);

    const desktopFade = desktopHorizon * (inDesktopTextBand ? 0.42 : 1);
    const mobileFade =
      mobileHorizon * mobileNavbarTop * (inMobileTextBand ? 0.38 : 1);

    if (desktopFade < 0.05 && mobileFade < 0.05) continue;

    stars.push({
      xRatio,
      yDesktop,
      yMobile,
      radius,
      baseAlpha,
      glowRadius,
      spikeLength,
      rgb: pickStarColor(rand),
      phase: rand() * Math.PI * 2,
      speed: 0.55 + rand() * 1.25,
      shimmerAmp,
      desktopFade,
      mobileFade,
    });
  }

  return stars;
}

const STAR_CATALOG = buildStarCatalog(68);

export function HeroStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSpike = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      len: number,
      rgb: readonly [number, number, number],
      alpha: number
    ) => {
      const grad = ctx.createLinearGradient(
        x - dx * len,
        y - dy * len,
        x + dx * len,
        y + dy * len
      );
      const [r, g, b] = rgb;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(x - dx * len, y - dy * len);
      ctx.lineTo(x + dx * len, y + dy * len);
      ctx.stroke();
    };

    const renderFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const isPortrait = width < 768 && height > width * 1.1;

      for (let i = 0; i < STAR_CATALOG.length; i++) {
        // Slightly lighter density on narrow portrait phones
        if (isPortrait && i % 5 === 4) continue;

        const star = STAR_CATALOG[i];
        const fade = isPortrait ? star.mobileFade : star.desktopFade;
        if (fade < 0.04) continue;

        const x = star.xRatio * width;
        const y = (isPortrait ? star.yMobile : star.yDesktop) * height;
        const [r, g, b] = star.rgb;

        const twinkle = reduceMotion
          ? 1
          : 1 -
            star.shimmerAmp * 0.5 +
            star.shimmerAmp *
              0.5 *
              Math.sin(timeSec * star.speed + star.phase) *
              (0.85 + 0.15 * Math.cos(timeSec * (star.speed * 0.57) + star.phase * 1.7));

        const alpha = Math.max(0.02, Math.min(0.95, star.baseAlpha * fade * twinkle));
        const glowR = isPortrait ? star.glowRadius * 0.85 : star.glowRadius;

        // Exponentially tight optical glow — luminous core without puffy circles
        const halo = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        halo.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.82).toFixed(3)})`);
        halo.addColorStop(0.2, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.28).toFixed(3)})`);
        halo.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.06).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp micro-flare on beacon stars (only if unattenuated by headline band)
        if (star.spikeLength > 0 && fade > 0.65) {
          const spikeLen =
            star.spikeLength *
            (isPortrait ? 0.78 : 1) *
            (0.88 + 0.12 * twinkle);
          const spikeAlpha = Number((alpha * 0.36).toFixed(3));
          drawSpike(x, y, 1, 0, spikeLen, star.rgb, spikeAlpha);
          drawSpike(x, y, 0, 1, spikeLen, star.rgb, spikeAlpha);
        }

        // Sharp pinpoint star core
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.05).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, isPortrait ? Math.max(0.35, star.radius * 0.88) : star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduceMotion) {
      renderFrame(0);
      return () => {
        ro.disconnect();
      };
    }

    const start = performance.now();
    const tick = (now: number) => {
      renderFrame((now - start) * 0.001);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ zIndex: 5 }}
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
