"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const DOT_SIZE = 22;
const HALF = DOT_SIZE / 2;
/** Rendu au-dessus du grain (`body::before`) pour que le repère reste visible. */
const CURSOR_Z = 10002;

/** Position mise à jour dès les mouvements. */
const mouse = { x: -999, y: -999 };
if (typeof window !== "undefined") {
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
}

/**
 * Style d’origine du portfolio : cercle blanc + mix-blend (différence), pas curseur jaune/rempli.
 * Rendu porté sur document.body pour ne pas être masqué par les calques.
 */
export function YellowDotCursor({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active || !mounted) return;

    el.style.transform = `translate3d(${mouse.x - HALF}px, ${mouse.y - HALF}px, 0)`;
    el.style.opacity = "1";

    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX - HALF}px, ${e.clientY - HALF}px, 0)`;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [active, mounted]);

  if (!active || !mounted) return null;

  const dot = (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 hidden lg:block"
      style={{
        width: DOT_SIZE,
        height: DOT_SIZE,
        zIndex: CURSOR_Z,
        borderRadius: "50%",
        background: "#FFFFFF",
        mixBlendMode: "difference",
        opacity: 0,
        willChange: "transform",
      }}
    />
  );

  return createPortal(dot, document.body);
}
