"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { experience } from "@/lib/content";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 55%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => setMounted(true), []);

  return (
    <section id="experience" ref={ref} className="scroll-mt-24 bg-raised px-4 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="mx-auto frame">
        <p className="type-kicker text-muted">Experience</p>
        <h2 className="type-title mt-4">
          <LineReveal>The long cut.</LineReveal>
        </h2>
        <ol className="relative mt-14 border-l border-white/10">
          {mounted ? (
            <motion.div
              style={{ scaleY }}
              className="timeline-line absolute top-0 bottom-0 -left-px w-px origin-top bg-accent"
            />
          ) : (
            <div className="absolute top-0 bottom-0 -left-px w-px origin-top scale-y-0 bg-accent" />
          )}
          {experience.map((item) => (
            <li key={item.year} className="group relative grid gap-2 py-8 pl-8 sm:grid-cols-[6.5rem_1fr] sm:gap-10">
              <span className="absolute top-10 -left-[5px] h-2.5 w-2.5 rounded-full border border-accent bg-raised transition-colors duration-300 group-hover:bg-accent" />
              <p className="text-sm tracking-[0.16em] text-accent">{item.year}</p>
              <div>
                <h3 className="font-serif text-[clamp(1.6rem,1.1rem+1.6vw,2.25rem)] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-1.5">
                  {item.role}
                </h3>
                <p className="type-lead mt-2 max-w-xl text-muted">{item.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
