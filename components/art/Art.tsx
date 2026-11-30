"use client";

import { LineReveal } from "@/components/motion/LineReveal";
import { art } from "@/lib/content";

export function Art() {
  return (
    <section id="art" className="scroll-mt-24 border-t border-white/10 py-16 sm:scroll-mt-28 sm:py-24 lg:py-32">
      <div className="mx-auto grid frame items-start gap-8 px-4 sm:px-8 md:grid-cols-[minmax(14rem,18rem)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:px-12">
        <div className="md:sticky md:top-28">
          <p className="type-kicker text-muted">Art</p>
          <h2 className="type-title mt-4">
            <LineReveal>Plates.</LineReveal>
          </h2>
          <p className="type-lead mt-5 max-w-xs text-muted">
            Five studies in black, warm paper, and one red. Move through them sideways.
          </p>
        </div>
        <div
          className="art-scroll -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 md:flex md:gap-4 md:overflow-x-auto md:pb-3"
          tabIndex={0}
          aria-label="Art plates"
        >
          {art.map((plate) => (
            <article key={plate.title} className="group w-[78vw] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none md:w-[42vw] md:max-w-[28rem] lg:w-[34vw] lg:max-w-[34rem] min-[1920px]:max-w-[40rem] min-[2560px]:w-[26vw] min-[2560px]:max-w-[46rem]">
              <div className="overflow-hidden bg-[#100e0c]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={plate.image}
                  alt=""
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:aspect-[4/5]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                <h3 className="font-serif text-[clamp(1.6rem,1.1rem+1.5vw,1.9rem)] tracking-[-0.03em]">{plate.title}</h3>
                <span className="text-[11px] tracking-[0.2em] text-accent">{plate.index}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{plate.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
