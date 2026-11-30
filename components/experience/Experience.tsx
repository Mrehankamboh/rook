"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { experience } from "@/lib/content";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 55%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => setMounted(true), []);

  return (
    <section
      id="experience"
      ref={ref}
      className="scroll-mt-24 border-t border-white/10 bg-raised sm:scroll-mt-28"
    >
      <div className="mx-auto grid frame gap-12 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-32">
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="type-kicker flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-accent" />
            <LineReveal>Experience</LineReveal>
          </p>
          <h2 className="type-title mt-5">
            <LineReveal>The long cut.</LineReveal>
          </h2>
          <p className="type-lead mt-6 max-w-xs text-muted">
            <LineReveal delay={0.08}>
              Twelve years at one standard. The room stayed small. The work got quieter.
            </LineReveal>
          </p>
          <p className="mt-10 font-serif text-[clamp(4.5rem,6vw,6.5rem)] leading-none tracking-[-0.06em] text-ink">
            <LineReveal>
              12<span className="text-accent">.</span>
            </LineReveal>
          </p>
          <p className="type-kicker mt-3 text-muted">
            <LineReveal delay={0.08}>Years in practice · Lisbon</LineReveal>
          </p>
        </header>

        <ol className="relative border-l border-white/10 lg:col-span-8">
          {mounted && reduce !== true ? (
            <motion.div
              style={{ scaleY }}
              className="timeline-line absolute top-0 bottom-0 -left-px w-px origin-top bg-accent"
            />
          ) : (
            <div className="absolute top-0 bottom-0 -left-px w-px bg-white/10" />
          )}
          {experience.map((item, index) => {
            const current = index === experience.length - 1;
            return (
              <li
                key={item.year}
                className="group relative border-b border-white/10 py-8 pl-6 sm:py-10 sm:pl-10"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-11 -left-[5px] h-2.5 w-2.5 rounded-full border bg-raised transition-colors duration-300 ${
                    current
                      ? "border-accent bg-accent"
                      : "border-white/30 group-hover:border-accent group-hover:bg-accent"
                  }`}
                />
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-serif text-[clamp(2.6rem,1.4rem+3vw,4rem)] leading-none tracking-[-0.05em] text-ink transition-colors duration-300 group-hover:text-accent">
                    <LineReveal>{item.year}</LineReveal>
                  </p>
                  <p className="type-kicker text-muted">
                    <LineReveal delay={0.08}>
                      {current ? <span className="text-accent">Now · </span> : null}
                      0{index + 1}
                    </LineReveal>
                  </p>
                </div>
                <h3 className="mt-5 font-serif text-[clamp(1.55rem,1.1rem+1.2vw,2.15rem)] leading-none tracking-[-0.03em]">
                  <LineReveal>{item.role}</LineReveal>
                </h3>
                <p className="type-lead mt-3 max-w-xl text-muted">
                  <LineReveal delay={0.06}>{item.line}</LineReveal>
                </p>
                <p className="mt-5 flex items-center gap-3 text-[11px] tracking-[0.18em] text-muted uppercase">
                  <span>
                    <LineReveal inline>{item.focus}</LineReveal>
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-white/20 transition-colors duration-300 group-hover:bg-accent" />
                  <span>
                    <LineReveal inline delay={0.08}>{item.place}</LineReveal>
                  </span>
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
