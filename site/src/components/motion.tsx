"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/** House easing — content settles, never bounces. */
export const EASE = [0.22, 0.61, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

function itemVariants(reduce: boolean): Variants {
  if (reduce) {
    return { hidden: { opacity: 1 }, show: { opacity: 1 } };
  }
  return {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };
}

type SectionProps = {
  children: ReactNode;
  className?: string;
  /** Viewport amount required before triggering (0–1). */
  amount?: number;
};

/**
 * Scroll-triggered stagger container. Children rendered as <Item> rise in
 * sequence the first time the section enters the viewport.
 */
export function Section({ children, className, amount = 0.2 }: SectionProps) {
  return (
    <motion.section
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </motion.section>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
};

/** A staggered child of <Section>. */
export function Item({ children, className }: ItemProps) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div className={className} variants={itemVariants(reduce)}>
      {children}
    </motion.div>
  );
}

type RiseProps = {
  children: ReactNode;
  className?: string;
  /** Entrance delay in seconds (for above-the-fold choreography). */
  delay?: number;
};

/** Deterministic entrance for above-the-fold hero pieces. */
export function Rise({ children, className, delay = 0 }: RiseProps) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
