"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { ease } from "@/lib/motion";

export function LineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function PlayReveal({
  play,
  delay = 0,
  children,
  className = "",
}: {
  play: boolean;
  delay?: number;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const hide = mounted && reduce === false && !play;

  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={false}
        animate={{ y: hide ? "115%" : "0%" }}
        transition={{ duration: hide ? 0 : 0.9, delay: hide ? 0 : delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}
