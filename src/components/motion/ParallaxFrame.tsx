"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  intensity?: number;
}

export function ParallaxFrame({
  children,
  className,
  innerClassName,
  intensity = 8,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${intensity}%`, `${intensity}%`]
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div
        style={reduceMotion ? undefined : { y, scale: 1.12 }}
        className={cn("h-full w-full will-change-transform", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
