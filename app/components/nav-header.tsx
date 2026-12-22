"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const navLinks = [
  { label: "Home", href: "#home-root" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const NAV_UNDERLINE_SHAPE: Record<number, string> = {
  0: "polygon(3% 30%, 98% 14%, 94% 74%, 7% 88%)",
  1: "polygon(5% 22%, 97% 10%, 93% 80%, 6% 90%)",
  2: "polygon(4% 26%, 96% 16%, 95% 78%, 8% 86%)",
  3: "polygon(2% 24%, 99% 12%, 91% 76%, 4% 92%)",
};

/** En haut de page le header reste en flux normal ; après ce décalage il repasse en barre fixe pour la navigation. */
const SHOW_FIXED_BAR_AFTER_SCROLL_Y = 96;

export function NavHeader() {
  const innerRef = useRef<HTMLDivElement>(null);
  const [barHeight, setBarHeight] = useState(0);
  const [pinned, setPinned] = useState(false);

  const measure = useCallback(() => {
    const el = innerRef.current;
    if (!el) return;
    setBarHeight(el.offsetHeight);
  }, []);

  useLayoutEffect(() => {
    measure();
    const el = innerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  useLayoutEffect(() => {
    const onScroll = () => setPinned(window.scrollY > SHOW_FIXED_BAR_AFTER_SCROLL_Y);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const reserveHeight = barHeight > 0 ? barHeight : 68;

  return (
    <>
      {pinned ? (
        <div
          aria-hidden
          className="w-full shrink-0"
          style={{ height: reserveHeight }}
        />
      ) : null}
      <nav
        aria-label="Main navigation"
        className={[
          "z-[100] w-full transition-[box-shadow,border-color,backdrop-filter] duration-300 ease-out",
          pinned
            ? "fixed left-0 right-0 top-0 border-b border-[#dcc7af]/40 bg-[#FAF8F5]/93 shadow-[0_8px_28px_rgba(80,52,22,0.07)] backdrop-blur-[10px] supports-[backdrop-filter]:bg-[#FAF8F5]/82"
            : "relative border-b border-transparent",
        ].join(" ")}
      >
        <div
          ref={innerRef}
          className="mx-auto flex max-w-[1200px] flex-col items-center gap-2 px-4 py-2.5 sm:flex-row sm:gap-8 sm:py-3 sm:px-6 md:py-3.5 lg:max-w-[1280px] lg:gap-10 lg:px-8"
        >
          <a
            href="#home-root"
            className="group relative isolate min-w-0 shrink-0 no-underline"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-[-6px] top-1/2 -z-10 h-[1.125em] max-h-8 -translate-y-1/2 rounded-full bg-[#DBB591]/45 opacity-90 transition-[transform] duration-300 group-hover:scale-x-[1.06] md:h-[1.05em]"
              style={{
                clipPath: "polygon(4% 24%, 97% 12%, 92% 76%, 8% 88%)",
              }}
            />
            <span className="font-[family-name:var(--font-noto)] text-[24px] font-semibold leading-none tracking-[0.03em] text-[#4a3424] transition-transform duration-300 group-hover:-translate-y-px sm:text-[27px] md:text-[29px]">
              {siteConfig.firstName}
            </span>
          </a>

          <ul className="m-0 flex w-full min-w-0 list-none flex-row flex-nowrap items-baseline justify-between gap-x-2 overflow-x-auto p-0 sm:flex-1 sm:justify-end overscroll-x-contain pb-0.5 pt-px [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-x-7 md:gap-x-9 [&::-webkit-scrollbar]:hidden">
            {navLinks.map((link, index) => {
              const shape = NAV_UNDERLINE_SHAPE[index % 4];

              return (
                <li key={link.href} className="shrink-0">
                  <a
                    href={link.href}
                    className={[
                      "group/nav relative isolate inline-block whitespace-nowrap px-0.5 pb-1.5 pt-px",
                      "font-[family-name:var(--font-noto)] text-[13px] font-semibold leading-none tracking-[0.02em] text-[#6f5036] sm:text-[15px] sm:tracking-[0.045em]",
                      "no-underline outline-none transition-[color] duration-200",
                      "hover:text-[#3d2819] focus-visible:text-[#3d2819] focus-visible:ring-2 focus-visible:ring-[#DBB591]/65 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] md:text-[16px]",
                    ].join(" ")}
                  >
                    <span className="relative z-[1]">{link.label}</span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-[-2px] right-[-2px] top-[calc(100%-2px)] -z-[0] h-3 origin-left scale-x-[0.15] rounded-[48%] bg-gradient-to-r from-[#E6C48F]/90 via-[#DBB591]/95 to-[#d4aa7a]/85 opacity-[0.45] blur-[0.2px] transition-[transform,opacity] duration-[280ms] ease-out group-hover/nav:scale-x-100 group-hover/nav:opacity-100 group-focus-visible/nav:scale-x-100 group-focus-visible/nav:opacity-100"
                      style={{ clipPath: shape }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
