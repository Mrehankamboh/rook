"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LineReveal } from "@/components/motion/LineReveal";
import { navLinks } from "@/lib/content";

type Box = { x: number; y: number; w: number; h: number };

const empty: Box = { x: 0, y: 0, w: 0, h: 0 };

export function LiquidNav({
  orientation = "horizontal",
  className = "",
  onPick,
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
  onPick?: () => void;
}) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);
  const spy = useRef<number | null>(null);
  const placeRef = useRef<(index: number | null) => void>(() => {});
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState<Box>(empty);
  const horizontal = orientation === "horizontal";

  const place = useCallback((index: number | null) => {
    const list = listRef.current;
    if (index === null || !list) {
      setActive(null);
      setBox(empty);
      return;
    }
    const link = list.querySelectorAll("a")[index];
    if (!link) return;
    const listBox = list.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    setActive(index);
    setBox({
      x: linkBox.left - listBox.left,
      y: linkBox.top - listBox.top,
      w: linkBox.width,
      h: linkBox.height,
    });
  }, []);

  placeRef.current = place;

  useEffect(() => {
    const ids = navLinks.map((item) => item.href.slice(1));
    let frame = 0;

    const sync = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);
      if (!sections.length) return;

      const line = window.innerHeight * 0.38;
      let id: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) id = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        id = sections[sections.length - 1].id;
      }
      const index = id ? ids.indexOf(id) : -1;
      spy.current = index >= 0 ? index : null;
      if (!hovering.current) placeRef.current(spy.current);
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    if (listRef.current) observer.observe(listRef.current);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  const primed = useRef(false);
  const visible = box.w > 0;
  const jump = !primed.current;
  if (visible) primed.current = true;
  const spring =
    reduce || jump
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 380, damping: 26, mass: 0.72 };

  return (
    <ul
      ref={listRef}
      className={`relative ${
        horizontal
          ? "flex items-center rounded-full bg-[#141210]/55 p-1 ring-1 ring-white/10 backdrop-blur-md"
          : "flex flex-col"
      } ${className}`}
      onMouseLeave={() => {
        hovering.current = false;
        place(spy.current);
      }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-accent shadow-[0_10px_28px_rgba(213,39,45,0.45)]"
        initial={false}
        animate={
          horizontal
            ? {
                x: box.x,
                y: box.y,
                width: visible ? box.w : 0,
                height: visible ? box.h : 0,
                opacity: visible ? 1 : 0,
              }
            : {
                x: 0,
                y: box.y + 14,
                width: 4,
                height: visible ? Math.max(box.h - 28, 18) : 0,
                opacity: visible ? 1 : 0,
              }
        }
        transition={spring}
      />
      {navLinks.map((link, index) => (
        <li key={link.href} className={horizontal ? "" : "border-b border-white/10"}>
          <a
            href={link.href}
            className={`relative z-10 block transition-colors duration-300 ${
              horizontal
                ? "rounded-full px-2.5 py-2 text-[13px] md:px-2.5 lg:px-3.5 lg:text-[14px] min-[1920px]:px-4 min-[1920px]:text-[15px] min-[2560px]:text-[17px]"
                : "py-3.5 pl-4 font-serif text-[clamp(1.85rem,8vw,2.5rem)] leading-none tracking-[-0.03em] sm:py-4 sm:pl-5"
            } ${active === index ? "text-white" : "text-muted hover:text-white"}`}
            onMouseEnter={() => {
              hovering.current = true;
              place(index);
            }}
            onFocus={() => {
              hovering.current = true;
              place(index);
            }}
            onBlur={(event) => {
              const next = event.relatedTarget;
              if (next instanceof Node && listRef.current?.contains(next)) return;
              hovering.current = false;
              place(spy.current);
            }}
            onClick={() => onPick?.()}
          >
            <LineReveal inline>{link.label}</LineReveal>
          </a>
        </li>
      ))}
    </ul>
  );
}
