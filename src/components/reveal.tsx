"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import type { MotionProps } from "framer-motion";

type RevealProps = Pick<MotionProps, "initial" | "animate" | "transition"> & { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className, delay = 0, initial, animate, transition }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : (initial ?? { opacity: 0, y: 20 })}
      animate={prefersReducedMotion ? undefined : (animate ?? { opacity: 1, y: 0 })}
      whileInView={prefersReducedMotion ? undefined : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={prefersReducedMotion ? undefined : (transition ?? { duration: 0.5, delay })}
    >
      {children}
    </motion.div>
  );
}
