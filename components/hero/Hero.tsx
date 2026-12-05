"use client";

import { PlayReveal, useRefreshPlay } from "@/components/motion/LineReveal";
import { FillLink, OutlineLink, TextLink } from "@/components/ui/Buttons";

const strip = [
  { label: "Studio", value: "ROOK" },
  { label: "Practice", value: "Identity & sites" },
  { label: "City", value: "Lisbon" },
  { label: "Since", value: "2014" },
];

export function Hero() {
  const play = useRefreshPlay();

  return (
    <section id="top" className="relative flex flex-col bg-bg">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-scene scene-bg absolute inset-0" />
      </div>
      <div
        aria-hidden="true"
        className="hero-read pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 frame mx-auto flex w-full flex-col pt-24 lg:pt-28">
        <div className="lg:max-w-[980px] xl:max-w-[1120px] min-[1800px]:max-w-[72rem]">
          <p className="type-kicker mark-dot text-muted">Design studio</p>
          <h1 className="type-display mt-5 max-w-[12ch] text-ink">
            <PlayReveal play={play} delay={0.12} className="!-mb-[0.28em]">
              Shape the
            </PlayReveal>
            <PlayReveal play={play} delay={0.22} className="!-mb-[0.28em]">
              work. Keep
            </PlayReveal>
            <PlayReveal play={play} delay={0.32} className="!mb-0 !pb-[0.08em]">
              <span className="text-accent italic">the edge.</span>
            </PlayReveal>
          </h1>
          <p className="type-lead mt-6 max-w-[34rem] leading-[1.65] text-muted">
            A studio for identity, websites, and the art that frames them. We edit until the page feels inevitable.
          </p>
          <div className="mt-6 flex flex-col gap-3 pb-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 lg:mt-8 lg:pb-8">
            <FillLink href="#contact" className="w-full sm:w-auto sm:min-w-[9.5rem]">
              Start a project
            </FillLink>
            <OutlineLink href="#projects" className="w-full sm:w-auto sm:min-w-[9.5rem]">
              View projects
            </OutlineLink>
            <TextLink href="#about" className="self-start">
              The studio
            </TextLink>
          </div>
        </div>
      </div>

      <dl className="relative z-10 border-t border-white/15 bg-bg/70 backdrop-blur-md">
        <div className="frame grid grid-cols-2 sm:grid-cols-4">
        {strip.map((item) => (
          <div key={item.label} className="border-white/10 py-3.5 sm:border-l sm:py-4 sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
            <dt className="type-kicker text-muted">{item.label}</dt>
            <dd className="mt-1 font-serif text-base leading-tight tracking-[-0.03em] text-ink sm:text-lg">
              {item.value}
            </dd>
          </div>
        ))}
        </div>
      </dl>
    </section>
  );
}
