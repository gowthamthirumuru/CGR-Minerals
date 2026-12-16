"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface MaskedRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
  as?: "div" | "span" | "p";
}

export function MaskedReveal({
  children,
  delay = 0,
  immediate = false,
  className,
  as = "div",
}: MaskedRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.05 });
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag =
    as === "span" ? motion.span : as === "p" ? motion.p : motion.div;

  const shouldReveal = immediate || isInView;

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden", className)}>
      <MotionTag
        initial={{ y: 24, opacity: 0 }}
        animate={shouldReveal ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </MotionTag>
    </div>
  );
}

interface FadeRiseProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function FadeRise({
  children,
  delay = 0,
  immediate = false,
  className,
}: FadeRiseProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.05 });
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const shouldReveal = immediate || isInView;

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, y: 16 }}
      animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
