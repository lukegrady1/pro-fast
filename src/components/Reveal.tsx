"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** stagger index — multiplies the base delay */
  delay?: number;
  /** vertical travel in px (ignored under reduced motion) */
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
  once?: boolean;
}

/**
 * Reveal — scroll-in wrapper. opacity 0→1 + rise, expo-out, fires once.
 * Under prefers-reduced-motion it degrades to an opacity-only fade (no transform).
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: delay * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-15% 0px -15% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
