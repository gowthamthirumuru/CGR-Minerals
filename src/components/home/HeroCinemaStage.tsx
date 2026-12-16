"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ASSET_MANIFEST } from "@/data/assets";
import { HeroStarfield } from "./HeroStarfield";

// #4: Deterministic pinpoints aligned to the curved right-side haul road in 03-mid-quarry-empty.png
const QUARRY_LIGHTS = [
  { left: "60.4%", top: "63.2%", delay: 0.0, duration: 4.4, size: 3 },
  { left: "65.1%", top: "64.0%", delay: 0.9, duration: 5.2, size: 2.5 },
  { left: "70.3%", top: "64.8%", delay: 1.7, duration: 4.8, size: 3 },
  { left: "75.6%", top: "65.5%", delay: 0.4, duration: 6.1, size: 2.5 },
  { left: "81.2%", top: "66.3%", delay: 2.1, duration: 5.4, size: 3 },
  { left: "86.8%", top: "67.1%", delay: 1.2, duration: 4.9, size: 2.5 },
  { left: "92.2%", top: "68.0%", delay: 2.6, duration: 5.8, size: 3 },
];

// #7: Deterministic thermal dust motes scoped strictly inside the lit quarry amphitheater (z-35)
const THERMAL_MOTES = [
  { left: "26%", bottom: "18%", size: 2, duration: 11, delay: 0.0, driftX: 12 },
  { left: "31%", bottom: "26%", size: 1.5, duration: 14, delay: 1.4, driftX: -8 },
  { left: "36%", bottom: "14%", size: 2.5, duration: 12.5, delay: 2.8, driftX: 10 },
  { left: "41%", bottom: "22%", size: 1.5, duration: 15, delay: 0.6, driftX: -12 },
  { left: "46%", bottom: "16%", size: 2, duration: 10.5, delay: 3.1, driftX: 8 },
  { left: "51%", bottom: "28%", size: 2, duration: 13.5, delay: 1.8, driftX: -10 },
  { left: "55%", bottom: "15%", size: 1.5, duration: 12, delay: 4.0, driftX: 14 },
  { left: "60%", bottom: "24%", size: 2.5, duration: 14.5, delay: 0.9, driftX: -6 },
  { left: "64%", bottom: "19%", size: 1.5, duration: 11.5, delay: 2.3, driftX: 9 },
  { left: "69%", bottom: "27%", size: 2, duration: 13, delay: 3.6, driftX: -11 },
  { left: "73%", bottom: "17%", size: 1.5, duration: 15.5, delay: 1.1, driftX: 7 },
  { left: "39%", bottom: "32%", size: 2, duration: 12.8, delay: 4.5, driftX: -9 },
];

// #3: Subtle SVG fractal grain data URI to fuse layers and eliminate 8-bit navy sky banding
const FILM_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

export function HeroCinemaStage() {
  const stageRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Pointer coordinates (mouse-only) distributed proportionally by optical depth
  const pointerX = useMotionValue(0);
  const smoothPx = useSpring(pointerX, { stiffness: 100, damping: 24 });

  const farPointerX = useTransform(smoothPx, [-1, 1], [-2, 2]);
  const textPointerX = useTransform(smoothPx, [-1, 1], [-4, 4]);
  const midPointerX = useTransform(smoothPx, [-1, 1], [-6, 6]);
  const monoPointerX = useTransform(smoothPx, [-1, 1], [-10, 10]);
  const fgPointerX = useTransform(smoothPx, [-1, 1], [-16, 16]);

  // Continuous 0 -> 1 depth-ordered parallax driven directly by scroll (0ms lag on mobile touch, Lenis-smoothed on desktop)
  const skyY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "0px" : "-12px"]);
  const skyScale = useTransform(scrollYProgress, [0, 1], [1.0, isMobile ? 1.0 : 1.03]);

  const farY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-14px" : "-22px"]);
  const farScale = useTransform(scrollYProgress, [0, 1], [1.0, isMobile ? 1.03 : 1.05]);

  // #5: Aerial perspective haze between mountains/quarry & rim halo behind monolith
  const farMistOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.48, 0.65]);
  const rimHaloOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.22, 0.58, 0.8]);

  // #10: Sky wordmark rises gracefully into upper frame
  const textGroupY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-90px" : "-85px"]);
  const textGroupScale = useTransform(scrollYProgress, [0, 1], [1.0, isMobile ? 0.94 : 0.97]);
  const textGroupOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [1, 0.94, isMobile ? 0.42 : 0.55]
  );
  const quoteY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-10px" : "-12px"]);

  const midQuarryY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-58px" : "-48px"]);
  const midQuarryScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.12]);

  const monolithY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-80px" : "-56px"]);
  const monolithScale = useTransform(scrollYProgress, [0, 1], [0.96, 1.16]);

  const fgY = useTransform(scrollYProgress, [0, 1], ["0px", isMobile ? "-112px" : "-86px"]);
  const fgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.22]);

  // #10: Bottom copper transition rule illuminating smoothly before Section 01
  const handoffLineOpacity = useTransform(scrollYProgress, [0.68, 0.96], [0, 0.85]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || isMobile || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerX.set(nx);
  };

  return (
    <section
      ref={stageRef}
      aria-label="CGR Minerals Sericite Quarry Hero"
      className={
        reduceMotion
          ? "relative h-[92svh] min-h-[600px] w-full overflow-hidden bg-[#030A18]"
          : "relative h-[160svh] w-full overflow-x-clip bg-[#030A18] md:h-[168vh]"
      }
    >
      <div
        onPointerMove={handlePointerMove}
        onMouseLeave={() => {
          pointerX.set(0);
        }}
        className="sticky top-0 h-[100dvh] min-h-[560px] w-full overflow-hidden bg-[#030A18]"
      >
        {/* PLANE 0 (z-0): Deep Midnight-Navy Dusk Sky */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { y: skyY, scale: skyScale, transformOrigin: "center top" }
          }
          className="pointer-events-none absolute -top-[6%] inset-x-[-2%] bottom-[-10%] z-0 will-change-transform"
        >
          <Image
            src={ASSET_MANIFEST.parallaxHero.sky}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </motion.div>

        {/* STATIC CELESTIAL OVERLAY (z-5): Glowing stars locked to sky bg without scroll parallax */}
        <HeroStarfield />

        {/* PLANE 1 (z-10): Realistic Layered Night Mountain Ranges */}
        <motion.div
          style={
            reduceMotion
              ? { zIndex: 10 }
              : {
                  y: farY,
                  scale: farScale,
                  x: farPointerX,
                  transformOrigin: "bottom center",
                  zIndex: 10,
                }
          }
          className="pointer-events-none absolute inset-x-[-3%] top-0 bottom-[-5%] z-10 will-change-transform md:bottom-[-7%]"
        >
          <Image
            src={ASSET_MANIFEST.parallaxHero.farMountains}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom brightness-[0.86] contrast-[1.06] saturate-[0.82]"
          />
        </motion.div>

        {/* #5: Aerial Perspective Indigo Mist Veil between Far Mountains and Quarry */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? { opacity: 0.35 } : { opacity: farMistOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[46%] z-[15] h-52 bg-[linear-gradient(to_bottom,transparent,rgba(8,22,48,0.36)_55%,transparent)]"
        />

        {/* #6 & #10: TYPOGRAPHY (z-20) — Moon 'C' + GR + Copper 'Minerals' */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                  y: textGroupY,
                  scale: textGroupScale,
                  opacity: textGroupOpacity,
                  x: textPointerX,
                }
          }
          className="pointer-events-none absolute inset-x-0 top-[21%] z-20 mx-auto max-w-[1440px] px-5 text-center will-change-transform sm:top-[24%] md:top-[27%] md:px-10"
        >
          {/* #6: Moon C + GR + Copper Minerals */}
          <h1 className="flex flex-wrap items-center justify-center gap-x-3 font-display text-[clamp(2.85rem,7.2vw,6.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#F2F4F8] drop-shadow-[0_14px_40px_rgba(2,6,14,0.78)] sm:gap-x-4">
            <span className="inline-flex items-center overflow-visible pb-1">
              <motion.span
                initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center"
              >
                <span className="sr-only">C</span>
                <span
                  aria-hidden="true"
                  className="relative -mr-[0.16em] inline-block h-[1.02em] w-[0.94em] shrink-0 translate-y-[0.01em]"
                >
                  <Image
                    src={ASSET_MANIFEST.parallaxHero.crescentMoon}
                    alt=""
                    fill
                    priority
                    sizes="120px"
                    className="object-contain drop-shadow-[0_0_22px_rgba(226,232,240,0.35)]"
                  />
                </span>
                <span>GR</span>
              </motion.span>
            </span>
            <span className="overflow-hidden pb-1">
              <motion.span
                initial={reduceMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.8,
                  delay: 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block bg-gradient-to-b from-[#F5AE7C] via-[#DF8448] to-[#B65D27] bg-clip-text pr-[0.06em] font-serif font-normal italic text-transparent drop-shadow-[0_10px_28px_rgba(200,114,59,0.28)]"
              >
                Minerals
              </motion.span>
            </span>
          </h1>

          {/* #6: Center-drawn horizontal copper hairline with glowing center glint */}
          <div className="relative mx-auto mt-3 flex items-center justify-center sm:mt-4">
            <motion.span
              aria-hidden="true"
              initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.95 }}
              transition={{
                duration: 0.7,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex h-[1px] w-24 origin-center items-center justify-center bg-gradient-to-r from-transparent via-[#E08145] to-transparent sm:w-36"
            >
              <span className="h-[3px] w-7 rounded-full bg-[#FFE2C4] blur-[0.5px] shadow-[0_0_12px_rgba(224,129,69,0.9)]" />
            </motion.span>
          </div>

          <motion.div
            style={reduceMotion ? undefined : { y: quoteY }}
            className="overflow-hidden pt-2 will-change-transform"
          >
            <motion.p
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto max-w-lg font-serif text-lg italic tracking-[0.02em] text-[#CBD5E1] drop-shadow-[0_6px_18px_rgba(2,6,14,0.88)] sm:text-2xl"
            >
              “Powering progress from earth’s resources.”
            </motion.p>
          </motion.div>
        </motion.div>

        {/* PLANE 2 (z-30): Stepped Open-Pit Quarry + #4 Living Haul-Road Amber Lights */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                  y: midQuarryY,
                  scale: midQuarryScale,
                  x: midPointerX,
                  transformOrigin: "50% 85%",
                }
          }
          className="pointer-events-none absolute inset-x-[-3%] top-0 bottom-[-14%] z-30 will-change-transform md:bottom-[-18%]"
        >
          <Image
            src={ASSET_MANIFEST.parallaxHero.midQuarry}
            alt="Stepped open-pit Sericite quarry amphitheater in AP & TG"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />

          {/* #4: Subtle breathing amber quarry lights locked strictly to the right-side bench */}
          {!reduceMotion && (
            <div aria-hidden="true" className="hidden md:block">
              {QUARRY_LIGHTS.map((light, i) => (
                <motion.span
                  key={i}
                  style={{
                    left: light.left,
                    top: light.top,
                    width: light.size,
                    height: light.size,
                    boxShadow: "0 0 8px 1px rgba(240, 168, 92, 0.55)",
                  }}
                  animate={{ opacity: [0.28, 0.92, 0.28] }}
                  transition={{
                    duration: light.duration,
                    delay: light.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute rounded-full bg-[#F5BA73]"
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* #5 & #7 (z-35): Warm Copper Rim Halo Behind Monolith + Scoped Quarry Dust Motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[35] overflow-hidden"
        >
          <motion.div
            style={reduceMotion ? { opacity: 0.35 } : { opacity: rimHaloOpacity }}
            className="absolute bottom-[10%] left-1/2 h-72 w-[78vw] max-w-[820px] -translate-x-1/2 bg-[radial-gradient(ellipse_62%_50%_at_42%_60%,rgba(200,114,59,0.24),rgba(16,40,84,0.14)_55%,transparent_80%)]"
          />

          {!reduceMotion && (
            <div className="hidden sm:block">
              {THERMAL_MOTES.map((mote, i) => (
                <motion.span
                  key={i}
                  style={{
                    left: mote.left,
                    bottom: mote.bottom,
                    width: mote.size,
                    height: mote.size,
                  }}
                  animate={{
                    y: [0, -85],
                    x: [0, mote.driftX],
                    opacity: [0, 0.42, 0],
                  }}
                  transition={{
                    duration: mote.duration,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute rounded-full bg-[#E8D8BE]"
                />
              ))}
            </div>
          )}
        </div>

        {/* PLANE 3 (z-40): Grey Sericite Monolith */}
        <motion.div
          style={
            reduceMotion
              ? { transformOrigin: "bottom center" }
              : {
                  y: monolithY,
                  scale: monolithScale,
                  x: monoPointerX,
                  transformOrigin: "bottom center",
                }
          }
          className="pointer-events-none absolute bottom-[-13%] left-1/2 z-40 aspect-[3/2] w-[112vw] max-w-[520px] -translate-x-1/2 will-change-transform sm:w-[76vw] sm:max-w-[700px] md:bottom-[-11%] lg:w-[50vw] lg:max-w-[820px]"
        >
          <Image
            src={ASSET_MANIFEST.parallaxHero.monolith}
            alt="Natural ash-grey Sericite mineral boulder monolith"
            fill
            priority
            sizes="(max-width: 768px) 112vw, 820px"
            className="object-contain object-bottom md:drop-shadow-[0_22px_44px_rgba(2,6,14,0.82)]"
          />
        </motion.div>

        {/* PLANE 4 (z-50): Foreground Basalt & Rubble */}
        <motion.div
          style={
            reduceMotion
              ? { transformOrigin: "bottom center" }
              : {
                  y: fgY,
                  scale: fgScale,
                  x: fgPointerX,
                  transformOrigin: "bottom center",
                }
          }
          className="pointer-events-none absolute bottom-[-18%] left-1/2 z-50 aspect-[2/1] w-[180vw] min-w-[580px] -translate-x-1/2 will-change-transform md:bottom-[-16%] md:w-[112vw]"
        >
          <Image
            src={ASSET_MANIFEST.parallaxHero.foreground}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* #3: 35mm Cinema Micro-Grain (desktop) & Anti-Banding Vignette */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: FILM_GRAIN_SVG }}
          className="pointer-events-none absolute inset-0 z-[56] hidden opacity-[0.045] mix-blend-overlay md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[57] bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(2,5,12,0.55)_100%)]"
        />

        {/* #10: Subtle Copper Horizon Handoff Seam into Section 01 */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: handoffLineOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[58] h-[1px] bg-gradient-to-r from-transparent via-[#DF8448]/75 to-transparent"
          />
        )}
      </div>
    </section>
  );
}
