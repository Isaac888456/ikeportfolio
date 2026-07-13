"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/lib/motion";

export interface HeroContentProps {
  handle: string;
  badge: string;
  headline: string;
  highlight: string;
  subheading: string;
}

export function HeroContent({
  handle,
  badge,
  headline,
  highlight,
  subheading,
}: HeroContentProps) {
  const reduce = useReducedMotion();
  const initial = reduce ? undefined : "hidden";
  const animate = reduce ? undefined : "show";

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <motion.div
        variants={staggerContainer}
        initial={initial}
        animate={animate}
        className="container relative flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20"
      >
        <motion.p
          variants={fadeUp}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          {handle} — {badge}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {headline}
          {highlight && (
            <>
              <br className="hidden sm:block" />{" "}
              <span className="text-primary">{highlight}</span>
            </>
          )}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          {subheading}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/#projects">
              View projects
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/resume">
              <Download />
              View my CV
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
