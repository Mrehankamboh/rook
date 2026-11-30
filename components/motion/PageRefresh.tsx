"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { REFRESH_EVENT, ease } from "@/lib/motion";

const letters = ["R", "O", "O", "K"];

export function PageRefresh() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<"cover" | "leave" | "done">("cover");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduce === null) return;
    if (reduce) {
      document.documentElement.dataset.refresh = "done";
      window.dispatchEvent(new Event(REFRESH_EVENT));
      setPhase("done");
      return;
    }
    const leave = window.setTimeout(() => {
      setPhase("leave");
      window.dispatchEvent(new Event(REFRESH_EVENT));
    }, 1500);
    return () => window.clearTimeout(leave);
  }, [reduce]);

  if (mounted && (phase === "done" || reduce === true)) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-bg"
      aria-hidden="true"
      initial={{ y: 0 }}
      animate={{ y: phase === "leave" ? "-100%" : "0%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase !== "leave") return;
        document.documentElement.dataset.refresh = "done";
        setPhase("done");
      }}
    >
      <p className="flex">
        {letters.map((letter, index) => (
          <span key={`${letter}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block font-serif text-6xl tracking-[-0.04em] text-ink sm:text-7xl"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, delay: 0.12 + index * 0.07, ease }}
            >
              {letter}
            </motion.span>
          </span>
        ))}
      </p>
      <motion.span
        className="mt-6 block h-px w-36 origin-left bg-accent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.55, ease }}
      />
    </motion.div>
  );
}
