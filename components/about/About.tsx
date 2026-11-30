"use client";

import { LineReveal } from "@/components/motion/LineReveal";
import { TextLink } from "@/components/ui/Buttons";
import { facts, practices } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-28 border-t border-white/10 bg-raised">
      <div className="mx-auto grid frame md:grid-cols-2">
        <figure className="group relative min-h-[18rem] overflow-hidden sm:min-h-[22rem] md:min-h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/about-studio.jpg"
            alt="A cream sheet and a black plate on the studio table."
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#090807] via-[#090807]/70 to-transparent px-4 pt-16 pb-5 sm:px-8 lg:px-10">
            <span className="type-kicker text-ink/80">The table</span>
            <span className="type-kicker text-accent">Lisbon</span>
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 md:py-16 lg:px-14 lg:py-24">
          <p className="type-kicker flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-accent" />
            <LineReveal>About</LineReveal>
          </p>
          <h2 className="type-title mt-5 max-w-xl">
            <LineReveal>We hold the work</LineReveal>
            <LineReveal delay={0.08}>until it feels quiet</LineReveal>
            <LineReveal delay={0.16}>
              <span className="text-accent italic">and exact.</span>
            </LineReveal>
          </h2>
          <p className="type-lead mt-8 max-w-md text-muted">
            <LineReveal delay={0.2}>
              ROOK is a small studio for identity, websites, and the still art that frames them. We would rather remove a piece than add one.
            </LineReveal>
          </p>
          <p className="type-lead mt-4 max-w-md text-muted">
            <LineReveal delay={0.28}>
              Black carries the page. Red is allowed in one place at a time: a word, a rule, a plate. The limit is what makes it look finished.
            </LineReveal>
          </p>

          <ul className="mt-10 border-t border-white/10">
            {practices.map((item) => (
              <li key={item.index} className="group/row grid grid-cols-[auto_1fr] gap-x-5 border-b border-white/10 py-4">
                <span className="pt-1 text-[11px] tracking-[0.18em] text-accent">
                  <LineReveal inline>{item.index}</LineReveal>
                </span>
                <div>
                  <p className="font-serif text-[clamp(1.35rem,1rem+1.2vw,1.7rem)] tracking-[-0.03em] transition-transform duration-500 group-hover/row:translate-x-1">
                    <LineReveal>{item.title}</LineReveal>
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    <LineReveal delay={0.06}>{item.line}</LineReveal>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <TextLink href="#projects">Selected work</TextLink>
          </div>
        </div>
      </div>

      <dl className="mx-auto grid frame grid-cols-3 border-t border-white/10">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="group border-white/10 px-4 py-6 sm:border-l sm:px-8 sm:py-8 sm:first:border-l-0 lg:px-12 lg:py-10"
          >
            <dt className="type-kicker text-muted">
              <LineReveal>{fact.label}</LineReveal>
            </dt>
            <dd className="mt-2 font-serif text-[clamp(1.8rem,1rem+3vw,3rem)] tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-accent">
              <LineReveal delay={0.06}>{fact.value}</LineReveal>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
