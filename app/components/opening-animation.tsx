"use client";

import React, { useEffect, useRef, useState } from "react";

function easeOutCubic(t: number) { return 1 - Math.pow(1 - t, 3); }
function easeOutBack(t: number) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function easeInQuad(t: number) { return t * t; }

type AnimProps = { x: number; y: number; scale?: number; opacity?: number; rotate?: number };

function animate(el: HTMLElement, from: AnimProps, to: AnimProps, duration: number, easeFn: (t: number) => number) {
  return new Promise<void>(resolve => {
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const e = easeFn(t);
      const x = from.x + (to.x - from.x) * e;
      const y = from.y + (to.y - from.y) * e;
      const scale = (from.scale ?? 1) + ((to.scale ?? 1) - (from.scale ?? 1)) * e;
      const opacity = (from.opacity ?? 1) + ((to.opacity ?? 1) - (from.opacity ?? 1)) * e;
      const rotate = (from.rotate ?? 0) + ((to.rotate ?? 0) - (from.rotate ?? 0)) * e;
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.opacity = String(opacity);
      el.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
      if (t < 1) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });
}

function delay(ms: number) { return new Promise(r => setTimeout(r, ms)); }

function fitOpeningFontSize(opts: {
  els: { el: HTMLDivElement }[];
  innerWidth: number;
  firstWordGapTemplate: number[];
  secondWordGapTemplate: number[];
  baseWordGap: number;
}) {
  const horizontalMargin = Math.max(12, Math.min(28, opts.innerWidth * 0.05));
  const maxTotal = opts.innerWidth - horizontalMargin * 2;
  let fontSize = Math.min(100, opts.innerWidth / 8.2);

  while (fontSize >= 26) {
    for (const o of opts.els) {
      Object.assign(o.el.style, {
        fontSize: `${fontSize}px`,
      });
    }
    opts.els.forEach(o => {
      o.el.style.opacity = "0.01";
    });

    const s = fontSize / 100;
    const gaps1 = opts.firstWordGapTemplate.map(g => g * s);
    const gaps2 = opts.secondWordGapTemplate.map(g => g * s);
    const wordGap = opts.baseWordGap * s;

    const widths = opts.els.map(o => o.el.offsetWidth);
    const firstCount = gaps1.length;
    const firstWidths = widths.slice(0, firstCount);
    const secondWidths = widths.slice(firstCount, firstCount + gaps2.length);

    const firstWidth = firstWidths.reduce((sum, w, i) => sum + w + (gaps1[i] ?? 0), 0);
    const secondWidth = secondWidths.reduce((sum, w, i) => sum + w + (gaps2[i] ?? 0), 0);
    const totalWidth = firstWidth + wordGap + secondWidth;

    opts.els.forEach(o => {
      o.el.style.opacity = "0";
    });

    if (totalWidth <= maxTotal) return fontSize;
    fontSize -= 2;
  }
  const fallback = 26;
  for (const o of opts.els) {
    o.el.style.fontSize = `${fallback}px`;
  }
  return fallback;
}

export function OpeningAnimation({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [maskCircle, setMaskCircle] = useState<{ x: number; y: number } | null>(null);
  const [maskExpand, setMaskExpand] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const INNER_W = window.innerWidth;
    const INNER_H = window.innerHeight;
    const CENTER_X = INNER_W / 2;
    const CENTER_Y = INNER_H / 2;

    const letterDefs = [
      { char: "E", group: "first" },
      { char: "V", group: "first" },
      { char: "E", group: "first" },
      { char: "l", group: "first" },
      { char: "y", group: "first" },
      { char: "n", group: "first" },
      { char: "U", group: "second" },
      { char: "s", group: "second" },
      { char: "a", group: "second" },
      { char: "i", group: "second" },
      { char: "w", group: "second" },
      { char: "e", group: "second" },
      { char: "v", group: "second" },
      { char: "h", group: "second" },
      { char: "u", group: "second" },
    ];

    // Inner wrapper for letters — shake applies here, not the background
    const lettersWrapper = document.createElement("div");
    Object.assign(lettersWrapper.style, {
      position: "absolute", inset: "0", pointerEvents: "none",
    });
    container.appendChild(lettersWrapper);

    const firstWordGapsBase = [-2, 2, 1, 0, 2];
    const secondWordGapsBase = [0, 2, 2, 1, 0, 2, 2, 1];
    const baseWordGap = 36;

    // Create dot for "i" (size set after font fit)
    const iDot = document.createElement("div");
    Object.assign(iDot.style, {
      position: "absolute",
      borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 0 12px 4px rgba(255,255,255,0.4)", opacity: "0", willChange: "transform, opacity",
    });
    lettersWrapper.appendChild(iDot);

    // Create letter elements
    const els = letterDefs.map(def => {
      const el = document.createElement("div");
      Object.assign(el.style, {
        position: "absolute", fontSize: "100px", fontWeight: "600",
        color: "#ffffff", opacity: "0", willChange: "transform, opacity",
        userSelect: "none", lineHeight: "1",
        letterSpacing: "0.03em",
        fontFamily: 'var(--font-noto), "Noto Sans", ui-sans-serif, system-ui, sans-serif',
      });
      el.textContent = def.char === "i" ? "\u0131" : def.char;
      lettersWrapper.appendChild(el);
      return { el, char: def.char, group: def.group };
    });

    const FONT_SIZE = fitOpeningFontSize({
      els,
      innerWidth: INNER_W,
      firstWordGapTemplate: firstWordGapsBase,
      secondWordGapTemplate: secondWordGapsBase,
      baseWordGap,
    });
    els.forEach(o => {
      o.el.style.fontSize = `${FONT_SIZE}px`;
    });

    const scale = FONT_SIZE / 100;
    const dotSize = Math.max(11, Math.round(22 * scale));
    Object.assign(iDot.style, {
      width: `${dotSize}px`,
      height: `${dotSize}px`,
    });

    // Measure and compute final positions
    els.forEach(o => { o.el.style.opacity = "0.01"; });

    const firstWordGaps = firstWordGapsBase.map(g => g * scale);
    const secondWordGaps = secondWordGapsBase.map(g => g * scale);
    const wordGap = baseWordGap * scale;
    const widths = els.map(o => o.el.offsetWidth);
    const firstCount = letterDefs.filter(l => l.group === "first").length;
    const secondCount = letterDefs.filter(l => l.group === "second").length;
    const firstWidths = widths.slice(0, firstCount);
    const secondWidths = widths.slice(firstCount, firstCount + secondCount);

    const firstWidth = firstWidths.reduce((sum, w, i) => sum + w + (firstWordGaps[i] ?? 0), 0);
    const secondWidth = secondWidths.reduce((sum, w, i) => sum + w + (secondWordGaps[i] ?? 0), 0);
    const totalWidth = firstWidth + wordGap + secondWidth;

    let x = CENTER_X - totalWidth / 2;
    const y = CENTER_Y - FONT_SIZE * 0.5;
    const finalPos: { x: number; y: number }[] = [];

    for (let i = 0; i < firstCount; i++) {
      finalPos.push({ x, y });
      x += widths[i] + (firstWordGaps[i] ?? 0);
    }
    x += wordGap;
    for (let i = 0; i < secondCount; i++) {
      const idx = firstCount + i;
      finalPos.push({ x, y });
      x += widths[idx] + (secondWordGaps[i] ?? 0);
    }

    els.forEach(o => { o.el.style.opacity = "0"; });

    // Flash element
    const flash = document.createElement("div");
    Object.assign(flash.style, {
      position: "absolute", width: "10px", height: "10px", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(200,160,120,0.6) 0%, transparent 70%)",
      pointerEvents: "none", opacity: "0",
    });
    lettersWrapper.appendChild(flash);

    async function run() {
      const yEl = els[0];
      const collisionEl = els[letterDefs.findIndex(l => l.group === "second")];

      // STEP 1: First letter rises from bottom
      const yCenterX = CENTER_X - yEl.el.offsetWidth / 2;
      const yStartY = INNER_H + Math.max(40, 50 * scale);
      const yEndY = CENTER_Y - FONT_SIZE * 0.5;

      await animate(yEl.el,
        { x: yCenterX, y: yStartY, scale: 4, opacity: 0.5 },
        { x: yCenterX, y: yEndY, scale: 1.2, opacity: 1 },
        700, easeOutCubic
      );
      await delay(150);

      // STEP 2: First letter of second word falls from top
      const collisionStartX = CENTER_X - collisionEl.el.offsetWidth / 2 + 20 * scale;
      const collisionStartY = -Math.max(72, 120 * scale);
      const collisionMeetY = CENTER_Y - FONT_SIZE * 0.5;

      collisionEl.el.style.opacity = "1";
      await animate(collisionEl.el,
        { x: collisionStartX, y: collisionStartY, scale: 1, opacity: 1 },
        { x: collisionStartX, y: collisionMeetY, scale: 1, opacity: 1 },
        600, easeInQuad
      );

      // STEP 3: Collision flash + shake
      const flashHalf = Math.max(4, 5 * scale);
      flash.style.left = CENTER_X - flashHalf + "px";
      flash.style.top = CENTER_Y - flashHalf + "px";
      flash.style.animation = "flashBurst 0.5s ease-out forwards";
      lettersWrapper.style.animation = "shake 0.4s ease-out";

      await Promise.all([
        animate(yEl.el,
          { x: CENTER_X - yEl.el.offsetWidth / 2, y: CENTER_Y - FONT_SIZE * 0.5, scale: 1.2, opacity: 1 },
          { x: CENTER_X - yEl.el.offsetWidth / 2 - 40 * scale, y: CENTER_Y - FONT_SIZE * 0.5, scale: 1.3, opacity: 1 },
          150, easeOutCubic
        ),
        animate(collisionEl.el,
          { x: collisionStartX, y: collisionMeetY, scale: 1, opacity: 1 },
          { x: collisionStartX + 40 * scale, y: collisionMeetY, scale: 1.3, opacity: 1 },
          150, easeOutCubic
        ),
      ]);

      // STEP 4: Other letters burst out immediately
      const vBursts = Math.min(1, INNER_H / 560);
      const burstLetters = [
        { obj: els[1], angle: -140, dist: 250 * scale * vBursts, burstX: 0, burstY: 0 },
        { obj: els[2], angle: -200, dist: 220 * scale * vBursts, burstX: 0, burstY: 0 },
        { obj: els[4], angle: -20, dist: 200 * scale * vBursts, burstX: 0, burstY: 0 },
        { obj: els[5], angle: 30, dist: 260 * scale * vBursts, burstX: 0, burstY: 0 },
      ];
      const burstOriginX = 25 * scale;

      const burstPromises = burstLetters.map(bl => {
        const rad = bl.angle * Math.PI / 180;
        bl.burstX = CENTER_X + Math.cos(rad) * bl.dist - burstOriginX;
        bl.burstY = CENTER_Y + Math.sin(rad) * bl.dist - FONT_SIZE * 0.5;
        return animate(bl.obj.el,
          { x: CENTER_X - burstOriginX, y: CENTER_Y - FONT_SIZE * 0.5, scale: 0.3, opacity: 0, rotate: (Math.random() - 0.5) * 60 },
          { x: bl.burstX, y: bl.burstY, scale: 1.1, opacity: 1, rotate: (Math.random() - 0.5) * 20 },
          450, easeOutCubic
        );
      });
      await Promise.all(burstPromises);
      lettersWrapper.style.animation = "";
      await delay(200);

      // STEP 5: Settle into final positions
      const settlePromises = els.map((obj, i) => {
        const currentX = parseFloat(obj.el.style.left) || 0;
        const currentY = parseFloat(obj.el.style.top) || 0;
        return animate(obj.el,
          { x: currentX, y: currentY, scale: parseFloat(obj.el.style.transform?.match(/scale\(([^)]+)\)/)?.[1] || "1"), opacity: 1, rotate: 0 },
          { x: finalPos[i].x, y: finalPos[i].y, scale: 1, opacity: 1, rotate: 0 },
          800, easeOutBack
        );
      });
      await Promise.all(settlePromises);

      // STEP 6: Dot of "i" bounces in immediately
      await delay(100);
      const iIdx = letterDefs.findIndex(l => l.char === "i");
      if (iIdx >= 0) {
        const iEl = els[iIdx].el;
        const iRect = iEl.getBoundingClientRect();
        const halfDot = dotSize / 2;
        const dotFinalX = iRect.left + iRect.width / 2 - halfDot;
        const dotFinalY = iRect.top - 2;

        await animate(iDot,
          { x: dotFinalX, y: -50 * scale, scale: 1, opacity: 1 },
          { x: dotFinalX, y: dotFinalY, scale: 1, opacity: 1 },
          400, easeInQuad
        );
        const bounceH = Math.max(10, 15 * scale);
        await animate(iDot,
          { x: dotFinalX, y: dotFinalY, scale: 1.3, opacity: 1 },
          { x: dotFinalX, y: dotFinalY - bounceH, scale: 1, opacity: 1 },
          150, easeOutCubic
        );
        await animate(iDot,
          { x: dotFinalX, y: dotFinalY - bounceH, scale: 1, opacity: 1 },
          { x: dotFinalX, y: dotFinalY, scale: 1, opacity: 1 },
          200, easeInQuad
        );

        // Glow intensifies and immediately triggers mask reveal
        const dotCenterX = dotFinalX + halfDot;
        const dotCenterY = dotFinalY + halfDot;

        iDot.style.transition = "box-shadow 0.6s ease-out";
        iDot.style.boxShadow = "0 0 30px 12px rgba(255,255,255,0.7), 0 0 60px 24px rgba(255,255,255,0.3)";

        // Start mask while glow is still expanding
        await delay(150);
        setMaskCircle({ x: dotCenterX, y: dotCenterY });
        await delay(30);
        setMaskExpand(true);
        setTimeout(onComplete, 900);
        return;
      }

      // Fallback reveal center if no "i" exists
      const fallbackX = INNER_W / 2;
      const fallbackY = INNER_H / 2;
      setMaskCircle({ x: fallbackX, y: fallbackY });
      await delay(30);
      setMaskExpand(true);
      setTimeout(onComplete, 900);
    }

    const timer = setTimeout(run, 100);
    return () => {
      clearTimeout(timer);
      if (container.contains(lettersWrapper)) container.removeChild(lettersWrapper);
      if (container.contains(flash)) container.removeChild(flash);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden [@media(pointer:coarse)]:cursor-auto [@media(pointer:fine)]:cursor-none"
      style={{
        backgroundColor: "#1e1e1e",
        fontFamily:
          'var(--font-noto), "Noto Sans", ui-sans-serif, system-ui, sans-serif',
        ...(maskCircle ? {
          clipPath: maskExpand
            ? `circle(0% at ${maskCircle.x}px ${maskCircle.y}px)`
            : `circle(150% at ${maskCircle.x}px ${maskCircle.y}px)`,
          transition: "clip-path 0.85s cubic-bezier(0.4, 0, 0.2, 1)",
        } : {}),
      }}
    >
      <style>{`
        @keyframes flashBurst {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(40); opacity: 0; }
        }
        @keyframes shake {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-4px, 2px); }
          20% { transform: translate(3px, -3px); }
          30% { transform: translate(-2px, 4px); }
          40% { transform: translate(4px, -1px); }
          50% { transform: translate(-3px, -2px); }
          60% { transform: translate(2px, 3px); }
          70% { transform: translate(-1px, -4px); }
          80% { transform: translate(3px, 2px); }
          90% { transform: translate(-2px, -1px); }
        }
      `}</style>
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url(/paper-texture.jpg)",
          backgroundSize: "600px",
          backgroundRepeat: "repeat",
          mixBlendMode: "soft-light",
          opacity: 0.35,
        }}
      />
    </div>
  );
}
