"use client";

import { LineReveal } from "@/components/motion/LineReveal";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="mx-auto frame">
        <p className="type-kicker text-muted">
          <LineReveal>Services</LineReveal>
        </p>
        <h2 className="type-title mt-4 max-w-xl">
          <LineReveal>Four ways</LineReveal>
          <LineReveal delay={0.08}>we take work.</LineReveal>
        </h2>
        <div className="mt-14 border-t border-white/10">
          {services.map((service, index) => (
            <article
              key={service.title}
              tabIndex={0}
              className="group relative border-b border-white/10 py-7 focus-visible:bg-white/[0.03] md:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <div className="grid items-baseline gap-3 md:grid-cols-[4.5rem_minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
                <span className="font-serif text-xl tracking-[-0.04em] text-muted transition-colors duration-300 group-hover:text-accent">
                  <LineReveal>0{index + 1}</LineReveal>
                </span>
                <h3 className="font-serif text-[clamp(1.75rem,1.1rem+2.4vw,3.4rem)] leading-none tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
                  <LineReveal delay={index * 0.06}>{service.title}</LineReveal>
                </h3>
                <p className="type-lead max-w-md text-muted md:translate-y-1 md:opacity-70 md:transition md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
                  <LineReveal delay={0.08 + index * 0.06}>{service.line}</LineReveal>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
