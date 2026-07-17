"use client";

import { motion } from "framer-motion";

interface AnimatedSectionProps {
  children: React.ReactNode;
  /** Delay in seconds before animation starts */
  delay?: number;
  className?: string;
}

/**
 * Mount fade-in + slide-up wrapper. Animates once on mount rather than on
 * scroll-into-view — scroll-triggered IntersectionObserver reveals left
 * long-page content stuck at opacity 0 when a section never crossed the
 * trigger margin (e.g. deep-linking straight to an anchor).
 */
export function AnimatedSection({
  children,
  delay = 0,
  className,
}: AnimatedSectionProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
