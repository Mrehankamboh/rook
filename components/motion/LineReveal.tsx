"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cloneElement, isValidElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { REFRESH_EVENT, ease } from "@/lib/motion";

export function useRefreshPlay() {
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

  return play;
}

function useInView(active: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!active) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSeen(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return { ref, seen };
}

function isHost(node: ReactElement) {
  return typeof node.type === "string";
}

function countLetters(node: ReactNode): number {
  if (typeof node === "string" || typeof node === "number") return String(node).replace(/\s/g, "").length;
  if (Array.isArray(node)) return node.reduce((sum, child) => sum + countLetters(child), 0);
  if (isValidElement(node) && isHost(node)) {
    return countLetters((node.props as { children?: ReactNode }).children);
  }
  return 0;
}

function Letters({
  children,
  show,
  moving,
  delay,
}: {
  children: ReactNode;
  show: boolean;
  moving: boolean;
  delay: number;
}) {
  const total = countLetters(children);
  const step = total > 32 ? 0.022 : 0.062;
  const cursor = { i: 0 };

  const renderNode = (node: ReactNode): ReactNode => {
    if (typeof node === "string" || typeof node === "number") {
      const parts = String(node).split(/(\s+)/);
      return (
        <span className="inline">
          {parts.map((part, partIndex) => {
            if (part === "") return null;
            if (/^\s+$/.test(part)) return <span key={`s-${partIndex}`}>{part}</span>;
            return (
              <span key={`w-${cursor.i}-${partIndex}`} className="inline-block whitespace-nowrap">
                {Array.from(part).map((char) => {
                  const index = cursor.i++;
                  const descends = /[gjpqy]/i.test(char);
                  return (
                    <span key={index} className={`inline-block overflow-hidden align-baseline ${descends ? "pb-[0.2em]" : "pb-[0.02em]"}`}>
                      <motion.span
                        className="inline-block"
                        initial={{ y: "110%" }}
                        animate={{ y: show ? "0%" : "110%" }}
                        transition={{
                          duration: moving ? 1.15 : 0,
                          delay: moving ? delay + Math.min(index * step, 1.25) : 0,
                          ease,
                        }}
                      >
                        {char}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
            );
          })}
        </span>
      );
    }
    if (Array.isArray(node)) return node.map((child, index) => <span key={index}>{renderNode(child)}</span>);
    if (isValidElement(node) && isHost(node)) {
      const element = node as ReactElement<{ children?: ReactNode }>;
      return cloneElement(element, undefined, renderNode(element.props.children));
    }
    return node;
  };

  return renderNode(children);
}

function BlockRise({
  children,
  show,
  moving,
  delay,
}: {
  children: ReactNode;
  show: boolean;
  moving: boolean;
  delay: number;
}) {
  return (
    <motion.span
      className="block"
      initial={{ y: "115%" }}
      animate={{ y: show ? "0%" : "115%" }}
      transition={{ duration: moving ? 1.15 : 0, delay: moving ? delay : 0, ease }}
    >
      {children}
    </motion.span>
  );
}

export function LineReveal({
  children,
  delay = 0,
  className = "",
  inline = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  inline?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = useRefreshPlay();
  const { ref, seen } = useInView(true);
  const show = reduce === true || (play && seen);
  const moving = show && reduce !== true;
  const letters = countLetters(children);

  return (
    <span ref={ref} className={`${inline ? "inline" : "block"} -mb-[0.08em] overflow-hidden pb-[0.04em] ${className}`}>
      {letters > 0 ? (
        <Letters show={show} moving={moving} delay={delay}>
          {children}
        </Letters>
      ) : (
        <BlockRise show={show} moving={moving} delay={delay}>
          {children}
        </BlockRise>
      )}
    </span>
  );
}

export function PlayReveal({
  play,
  delay = 0,
  children,
  className = "",
}: {
  play: boolean;
  delay?: number;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const show = reduce === true || play;
  const moving = show && reduce !== true;
  const letters = countLetters(children);

  return (
    <span className={`-mb-[0.12em] block overflow-hidden pb-[0.04em] ${className}`}>
      {letters > 0 ? (
        <Letters show={show} moving={moving} delay={delay}>
          {children}
        </Letters>
      ) : (
        <BlockRise show={show} moving={moving} delay={delay}>
          {children}
        </BlockRise>
      )}
    </span>
  );
}

export function RefreshWord({
  text,
  className = "",
  accentAt,
  mode = "refresh",
  rule = false,
}: {
  text: string;
  className?: string;
  accentAt?: number;
  mode?: "refresh" | "view";
  rule?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = useRefreshPlay();
  const { ref, seen } = useInView(mode === "view");
  const show = reduce === true || (play && (mode === "refresh" || seen));
  const moving = show && reduce !== true;

  return (
    <span ref={ref} className={`inline-flex flex-col items-stretch ${className}`}>
      <span className="inline-flex">
        {Array.from(text).map((letter, index) => (
          <span key={`${letter}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              className={`inline-block ${accentAt === index ? "text-accent" : ""}`}
              initial={{ y: "110%" }}
              animate={{ y: show ? "0%" : "110%" }}
              transition={{
                duration: moving ? 1.15 : 0,
                delay: moving ? 0.16 + index * 0.12 : 0,
                ease,
              }}
            >
              {letter === " " ? "\u00a0" : letter}
            </motion.span>
          </span>
        ))}
      </span>
      {rule ? (
        <motion.span
          aria-hidden="true"
          className="mt-[0.12em] block h-px w-full origin-left bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: show ? 1 : 0 }}
          transition={{ duration: moving ? 1.05 : 0, delay: moving ? 0.55 + text.length * 0.12 : 0, ease }}
        />
      ) : null}
    </span>
  );
}
