"use client";

import { LineReveal, RefreshWord } from "@/components/motion/LineReveal";
import { art } from "@/lib/content";

export function Art() {
  const [lead, chamber, signal, fold, pair] = art;

  return (
    <section id="art" className="scroll-mt-24 border-t border-white/10 px-4 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="mx-auto frame">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-8">
          <div className="max-w-xl">
            <p className="type-kicker text-accent">
              <LineReveal>Art</LineReveal>
            </p>
            <h2 className="type-title mt-4">
              <LineReveal delay={0.06}>Plates.</LineReveal>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">
              <LineReveal delay={0.14}>Five studies in black, warm paper, and one red. Each plate holds a single gesture.</LineReveal>
            </p>
          </div>
          <p className="font-serif text-[clamp(3.2rem,4vw,4.75rem)] leading-none tracking-[-0.04em] text-white/20">
            <RefreshWord text="05" mode="view" />
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
          <Plate plate={lead} className="lg:col-span-7" frame="h-[26rem] lg:h-[34rem]" position="object-[64%_center]" />
          <div className="grid content-start gap-10 lg:col-span-5 lg:gap-8 lg:pt-6">
            <Plate plate={chamber} frame="h-[22rem] lg:h-[20rem]" position="object-[78%_bottom]" />
            <Plate plate={signal} frame="h-[18rem] lg:h-[13rem]" position="object-center" />
          </div>
          <Plate plate={fold} className="lg:col-span-5" frame="h-[22rem] lg:h-[22rem]" position="object-center" />
          <Plate plate={pair} className="lg:col-span-7 lg:mt-12" frame="h-[26rem] lg:h-[26rem]" position="object-center" />
        </div>
      </div>
    </section>
  );
}

function Plate({
  plate,
  className = "",
  frame,
  position,
}: {
  plate: (typeof art)[number];
  className?: string;
  frame: string;
  position: string;
}) {
  return (
    <article className={`group ${className}`}>
      <div className={`relative overflow-hidden rounded-[18px] bg-[#100e0c] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/15 ${frame}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={plate.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.045] ${position}`}
        />
      </div>
      <div className="mt-4 border-t border-white/10 pt-3 transition-colors duration-300 group-hover:border-accent">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-[clamp(1.65rem,1.25rem+0.7vw,2.15rem)] leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
            <LineReveal>{plate.title}</LineReveal>
          </h3>
          <span className="font-serif text-lg leading-none text-accent">
            <LineReveal>{plate.index}</LineReveal>
          </span>
        </div>
        <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted">
          <LineReveal delay={0.06}>{plate.line}</LineReveal>
        </p>
      </div>
    </article>
  );
}
