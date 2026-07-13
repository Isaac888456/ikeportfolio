"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { fadeUp, revealViewport, staggerContainer } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before the reveal starts, in seconds. */
  delay?: number;
}

/** Fade + rise a single block into view on scroll. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger a list of children into view. Each direct child is wrapped in its own
 * motion item, so children can be plain (server-rendered) elements.
 */
export function Stagger({ children, className }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={fadeUp}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
