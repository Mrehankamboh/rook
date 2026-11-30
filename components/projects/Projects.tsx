"use client";

import { motion, useMotionValue, useReducedMotion, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-4 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="type-kicker text-accent">
              <LineReveal>Selected work</LineReveal>
            </p>
            <h2 className="type-title mt-4 max-w-xl">
              <LineReveal>Selected work.</LineReveal>
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 pb-2 text-sm text-accent transition-opacity hover:opacity-70">
            All work <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="relative mt-10 sm:mt-12">
          {projects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} count={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function documentTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function ProjectRow({
  project,
  index,
  count,
}: {
  project: (typeof projects)[number];
  index: number;
  count: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const scale = useMotionValue(1);
  const dim = useMotionValue(0);
  const photo = useMotionValue("none");
  const metrics = useRef({ pin: 0, height: 1, start: 0 });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const measure = () => {
      const card = ref.current;
      const stack = card?.parentElement;
      if (!card || !stack) return;
      const cards = [...stack.querySelectorAll<HTMLElement>(":scope > article")];
      const tallest = Math.max(...cards.map((item) => item.offsetHeight));
      const pin = Math.max(76, (window.innerHeight - tallest) / 2);
      cards.forEach((item) => {
        item.style.top = `${pin}px`;
      });
      if (index === count - 1) stack.style.paddingBottom = `${card.offsetHeight}px`;
      let top = documentTop(stack);
      for (const child of stack.children) {
        if (child === card) break;
        top += (child as HTMLElement).offsetHeight;
      }
      metrics.current = { pin, height: card.offsetHeight, start: top - pin };
    };
    const onScroll = () => {
      const card = ref.current;
      if (!card) return;
      const { pin, height, start } = metrics.current;
      const next = card.nextElementSibling;
      const coveredBy = next instanceof HTMLElement && next.tagName === "ARTICLE" ? next : null;
      const raw = coveredBy
        ? (pin + height - coveredBy.getBoundingClientRect().top) / Math.max(height, 1)
        : (window.scrollY - start) / Math.max(height, 1);
      const cover = Math.min(1, Math.max(0, raw));
      const eased = cover * cover * (3 - 2 * cover);
      scale.set(1 - 0.08 * eased);
      dim.set(0.5 * eased);
      photo.set(eased < 0.02 ? "none" : `brightness(${1 - 0.38 * eased})`);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    onScroll();
    const image = ref.current?.querySelector("img");
    if (image && !image.complete) image.addEventListener("load", onResize, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      image?.removeEventListener("load", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [count, dim, index, photo, scale]);

  const animate = mounted && reduce === false;
  const number = String(index + 1).padStart(2, "0");
  const tags = [project.year, project.place, project.delivered.split(",")[0].trim()];

  return (
    <article ref={ref} className="group sticky top-[18vh] border-t border-white/10 bg-[#090807] last:border-b" style={{ zIndex: index + 1 }}>
      <ProjectFace
        project={project}
        number={number}
        tags={tags}
        flip={index % 2 === 1}
        animate={animate}
        scale={scale}
        dim={dim}
        photo={photo}
      />
    </article>
  );
}

function ProjectFace({
  project,
  number,
  tags,
  flip,
  animate,
  scale,
  dim,
  photo,
}: {
  project: (typeof projects)[number];
  number: string;
  tags: string[];
  flip: boolean;
  animate: boolean;
  scale: MotionValue<number>;
  dim: MotionValue<number>;
  photo: MotionValue<string>;
}) {
  return (
    <motion.div
      style={animate ? { scale } : undefined}
      className="relative grid origin-top items-center gap-8 bg-[#090807] py-8 md:grid-cols-[1.2fr_1fr] md:gap-10 md:py-10"
    >
      <motion.div
        style={animate ? { filter: photo } : undefined}
        className={`relative aspect-[16/10] overflow-hidden rounded-[18px] ${flip ? "md:order-2" : ""}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-50" />
      </motion.div>
      <div className={flip ? "md:order-1" : ""}>
        <p className="text-[0.8125rem] font-semibold tracking-[0.06em] text-accent">
          <LineReveal>
            {number} / {project.tag}
          </LineReveal>
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
          <LineReveal delay={0.06}>{project.title}</LineReveal>
        </h3>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          {tags.map((tag) => (
            <span key={tag}>
              <LineReveal inline>{tag}</LineReveal>
            </span>
          ))}
        </div>
        <p className="mt-[18px] max-w-[38ch] text-base leading-relaxed text-ink/75">
          <LineReveal delay={0.1}>{project.line}</LineReveal>
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm text-accent">
          <LineReveal inline>View</LineReveal>
          <span aria-hidden="true">→</span>
        </span>
      </div>
      {animate ? <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#090807]" /> : null}
    </motion.div>
  );
}
