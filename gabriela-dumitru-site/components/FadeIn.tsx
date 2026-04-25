"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

// SKILL #4 — Organic, breathing entry. Not a pop-in.
// Custom easing: gentle, slightly overshooting ease-out (like an exhale settling).
const organicEase = [0.25, 0.4, 0.25, 1] as const;

export default function FadeIn({
  children,
  delay = 0,
  y = 24,
  className
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 1.1,
        delay,
        ease: organicEase,
        opacity: { duration: 1.3, delay, ease: "easeOut" }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
