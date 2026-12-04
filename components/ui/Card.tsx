"use client";
import { motion, useReducedMotion } from "motion/react";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`rounded-2xl border border-black/5 bg-white p-5 shadow-sm ${className}`}
    >
      {children}
    </motion.section>
  );
}
