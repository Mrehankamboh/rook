"use client";

import { useEffect, useState } from "react";
import { LiquidNav } from "@/components/nav/LiquidNav";
import { FillLink } from "@/components/ui/Buttons";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        stuck || open ? "bg-bg" : ""
      }`}
    >
      <div className="mx-auto flex h-16 frame items-center justify-between gap-3 sm:h-[4.5rem]">
        <a href="#top" aria-label="ROOK" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="ROOK" width={425} height={420} className="h-9 w-auto sm:h-10" />
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <LiquidNav />
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex">
            <FillLink href="#contact" className="h-10 px-4 text-[13px]">
              Start
            </FillLink>
          </span>
          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute top-0 left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-ink transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] bottom-0 z-40 overflow-y-auto bg-bg px-5 pb-16 sm:top-[calc(4.5rem+env(safe-area-inset-top))] sm:px-6 md:hidden">
          <nav aria-label="Mobile" className="pt-4">
            <LiquidNav orientation="vertical" onPick={() => setOpen(false)} />
          </nav>
          <div className="mt-8">
            <FillLink href="#contact" onClick={() => setOpen(false)}>
              Start a project
            </FillLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
