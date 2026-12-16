"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ASSET_MANIFEST } from "@/data/assets";
import { COMPANY } from "@/data/company";

export interface PageHeroBannerProps {
  eyebrow?: string;
  title?: string;
  accentTitle?: string;
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Animated atmospheric hero header shared across top-level platform routes.
 */
export function PageHeroBanner({
  eyebrow = `${COMPANY.operatingEntity} • AP & TG MINERAL BELT`,
  title = "About",
  accentTitle = "Us",
  imageSrc = ASSET_MANIFEST.headers.about,
  imageAlt = ASSET_MANIFEST.quarry.alt,
}: PageHeroBannerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[rgba(218,228,245,0.12)] pt-24 pb-10 sm:pt-28 sm:pb-14 md:pt-44 md:pb-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050A14]">
        <motion.div
          className="relative h-full w-full will-change-transform"
          initial={
            reduceMotion
              ? { scale: 1.02 }
              : { scale: 1.06, x: "-1.5%", y: "-1%" }
          }
          animate={
            reduceMotion
              ? { scale: 1.02 }
              : {
                  scale: [1.06, 1.15, 1.1, 1.06],
                  x: ["-1.5%", "1.8%", "-0.8%", "-1.5%"],
                  y: ["-1%", "1.5%", "-1.5%", "-1%"],
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#050A14]/75 via-[#050A14]/45 to-[#050A14]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14]/60 via-transparent to-[#050A14]/60" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DF8448] sm:text-[11px] sm:tracking-[0.22em]">
          {eyebrow}
        </span>
        <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.025em] text-[#F2F4F8] sm:mt-3 sm:text-4xl md:text-6xl">
          {title}{" "}
          {accentTitle ? (
            <span className="text-copper-gradient pr-1 font-serif font-normal italic">
              {accentTitle}
            </span>
          ) : null}
        </h1>
      </div>
    </section>
  );
}
