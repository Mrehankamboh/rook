"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { PlayReveal } from "@/components/motion/LineReveal";
import { FillLink, OutlineLink, TextLink } from "@/components/ui/Buttons";
import { REFRESH_EVENT } from "@/lib/motion";

const strip = [
  { label: "Studio", value: "ROOK" },
  { label: "Practice", value: "Identity & sites" },
  { label: "City", value: "Lisbon" },
  { label: "Since", value: "2014" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (reduce === null) return;
    if (reduce || document.documentElement.dataset.refresh === "done") {
      setPlay(true);
      return;
    }
    const start = () => setPlay(true);
    window.addEventListener(REFRESH_EVENT, start);
    const fallback = window.setTimeout(start, 2800);
    return () => {
      window.removeEventListener(REFRESH_EVENT, start);
      window.clearTimeout(fallback);
    };
  }, [reduce]);

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg lg:h-[100svh]">
      <div
        aria-hidden="true"
        className="hero-scene scene-bg pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-read pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 frame mx-auto flex w-full flex-1 flex-col justify-end min-[1800px]:justify-center">
        <div className="flex flex-col justify-end px-5 pt-28 pb-8 sm:px-8 lg:max-w-[760px] lg:px-12 lg:pt-32 lg:pb-10 xl:max-w-[860px] min-[1800px]:max-w-[34rem] min-[1800px]:pt-0 min-[1800px]:pb-16">
          <PlayReveal play={play} delay={0.05}>
            <p className="type-kicker flex items-center gap-3 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Design studio
            </p>
          </PlayReveal>
          <h1 className="type-display mt-5 max-w-[11ch] text-ink sm:max-w-[12ch]">
            <PlayReveal play={play} delay={0.12}>
              Shape the
            </PlayReveal>
            <PlayReveal play={play} delay={0.22}>
              work. Keep
            </PlayReveal>
            <PlayReveal play={play} delay={0.32}>
              <span className="text-accent italic">the edge.</span>
            </PlayReveal>
          </h1>
          <PlayReveal play={play} delay={0.42} className="mt-6 max-w-md">
            <p className="type-lead max-w-[34rem] text-muted">
              A studio for identity, websites, and the art that frames them. We edit until the page feels inevitable.
            </p>
          </PlayReveal>
          <PlayReveal play={play} delay={0.52} className="mt-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <FillLink href="#contact">Start a project</FillLink>
              <OutlineLink href="#projects">View projects</OutlineLink>
              <TextLink href="#about">The studio</TextLink>
            </div>
          </PlayReveal>
        </div>
      </div>

      <dl className="relative z-10 grid grid-cols-2 border-t border-white/15 bg-bg/70 backdrop-blur-md sm:grid-cols-4">
        {strip.map((item) => (
          <div key={item.label} className="border-white/10 px-4 py-3.5 sm:border-l sm:px-8 sm:py-4 sm:first:border-l-0 lg:px-12">
            <dt className="type-kicker text-muted">{item.label}</dt>
            <dd className="mt-1 font-serif text-base leading-tight tracking-[-0.03em] text-ink sm:text-lg">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
