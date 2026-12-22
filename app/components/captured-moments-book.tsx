"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { CapturedMomentSpread } from "@/lib/capturedMoments";
import { siteConfig } from "@/lib/siteConfig";

type Props = { moments: CapturedMomentSpread[] };
type FlipMode = "idle" | "next";

const FLIP_MS = 720;
/** Temps d’affichage de chaque spread avant passage automatique à la suivante. */
const REST_MS_AFTER_TURN = 9000;

/** Silhouette type papier / collage */
const BOOK_CLIP_OUTER =
  "polygon(2% 2.8%, 5.5% 0.4%, 19% 0%, 52% 0.5%, 92% 0.2%, 97.8% 2.5%, 99.5% 6.5%, 100% 12%, 99.8% 38%, 100% 64%, 99% 91%, 95.8% 98%, 71% 100%, 43% 99.4%, 14% 100%, 5% 97.8%, 0.6% 89%, 0.2% 58%, 0% 38%, 0.4% 14%)";

function DecorativeBookCorners() {
  const cornerSvg = (
    <svg width="76" height="76" viewBox="0 0 76 76" className="text-[#8d6845]" aria-hidden fill="none">
      <path
        d="M14 61 V14 H61"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
      <path
        d="M9 67 V9 H67"
        stroke="#b89560"
        strokeWidth={1.15}
        strokeDasharray="3 7"
        strokeLinecap="round"
        opacity={0.42}
      />
      <path
        d="M14 42 Q14 29 29 29 Q43 29 52 21"
        stroke="#a87848"
        strokeWidth={1.2}
        strokeLinecap="round"
        opacity={0.38}
      />
      <circle cx={14} cy={14} r={3} fill="currentColor" opacity={0.12} />
    </svg>
  );

  const common = "pointer-events-none absolute z-[38] opacity-[0.88] [-webkit-touch-callout:none]";

  return (
    <>
      <span className={`${common} left-[-4px] top-[-6px]`}>{cornerSvg}</span>
      <span className={`${common} right-[-4px] top-[-6px] rotate-90`}>{cornerSvg}</span>
      <span className={`${common} bottom-[-6px] right-[-4px] rotate-180`}>{cornerSvg}</span>
      <span className={`${common} bottom-[-6px] left-[-4px] -rotate-90`}>{cornerSvg}</span>
    </>
  );
}

/**
 * Livre Captured Moments — changement de page :
 * sous-couche = une seule image « suivante » ; recto = photo courante ;
 * verso = papier translucide (pas de deuxième raster).
 */
export function CapturedMomentsBook({ moments }: Props) {
  const n = moments.length;
  const [i, setI] = useState(0);
  const [angle, setAngle] = useState(0);
  const [flipMode, setFlipMode] = useState<FlipMode>("idle");
  const [instantReset, setInstantReset] = useState(false);

  const busy = useRef(false);
  const flipModeRef = useRef<FlipMode>("idle");
  const finishingTurnRef = useRef(false);
  const flipFallbackTimerRef = useRef<number | null>(null);
  const nRef = useRef(n);

  nRef.current = n;

  useEffect(() => {
    flipModeRef.current = flipMode;
  }, [flipMode]);

  const caption = moments[i].caption;
  const frontPhoto = moments[i];
  const underPhoto = moments[(i + 1) % n];
  const underPhotoSrc = underPhoto.image;

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = underPhotoSrc;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [underPhotoSrc]);

  useEffect(() => {
    return () => {
      if (flipFallbackTimerRef.current !== null) {
        window.clearTimeout(flipFallbackTimerRef.current);
      }
    };
  }, []);

  const finishTurnRef = useRef<(() => void) | null>(null);

  const goNext = useCallback(() => {
    if (busy.current || n < 2) return;
    busy.current = true;
    flipModeRef.current = "next";
    setFlipMode("next");
    setInstantReset(false);
    setAngle(-180);
    if (flipFallbackTimerRef.current !== null) {
      window.clearTimeout(flipFallbackTimerRef.current);
    }
    flipFallbackTimerRef.current = window.setTimeout(() => {
      flipFallbackTimerRef.current = null;
      finishTurnRef.current?.();
    }, FLIP_MS + 120);
  }, [n]);

  useEffect(() => {
    if (n < 2) return;
    const id = window.setInterval(() => {
      if (!busy.current) goNext();
    }, REST_MS_AFTER_TURN);
    return () => window.clearInterval(id);
  }, [n, goNext]);

  const completeTurnIfNeeded = useCallback(() => {
    if (!busy.current || flipModeRef.current !== "next") return;
    if (finishingTurnRef.current) return;

    if (flipFallbackTimerRef.current !== null) {
      window.clearTimeout(flipFallbackTimerRef.current);
      flipFallbackTimerRef.current = null;
    }

    finishingTurnRef.current = true;

    setInstantReset(true);
    setI((idx) => (idx + 1) % Math.max(1, nRef.current));

    requestAnimationFrame(() => {
      setAngle(0);
      flipModeRef.current = "idle";
      setFlipMode("idle");

      requestAnimationFrame(() => {
        setInstantReset(false);
        busy.current = false;
        finishingTurnRef.current = false;
      });
    });
  }, []);

  finishTurnRef.current = completeTurnIfNeeded;

  const onFlipFinish = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) return;
      const pn = e.propertyName;
      if (pn !== "transform" && pn !== "-webkit-transform") return;
      completeTurnIfNeeded();
    },
    [completeTurnIfNeeded]
  );

  if (n < 1) return null;

  const pageMinH = "min-h-[300px] sm:min-h-[360px] lg:min-h-[480px]";
  const easeFlip = "cubic-bezier(0.36, 0.06, 0.18, 1)";

  return (
    <div
      className="w-full [-webkit-touch-callout:none]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Captured moments, automatic slideshow"
      aria-live="polite"
    >
      {/* Cadre extérieur : halo pointillé + coins ornementaux (hors clip du livre) */}
      <div className="relative isolate mx-auto w-full px-[10px] py-[14px] sm:px-[18px] sm:py-[22px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-[26px_20px_30px_20px] rounded-[clamp(14px,2.8vw,22px)] border border-dashed border-[#b99a73]/42 sm:inset-[30px_24px_34px_24px]"
        />
        <DecorativeBookCorners />
        {/* filter déporté hors du bloc clip-path : évite des bugs où transitionend n’est pas émis */}
        <div
          style={{
            filter:
              "drop-shadow(0 26px 48px rgba(15,23,42,0.22)) drop-shadow(0 10px 22px rgba(60,48,36,0.14))",
          }}
        >
        <div
          className="grid w-full overflow-hidden bg-[#f5f2e9] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)] lg:items-stretch"
          style={{
            clipPath: BOOK_CLIP_OUTER,
            WebkitClipPath: BOOK_CLIP_OUTER,
          }}
        >
        <article
          lang="en"
          className={`relative z-10 flex min-w-0 flex-col border-b border-[#e8e4dc] bg-[#f5f2e9] px-8 py-9 sm:px-10 shadow-[inset_0_-3px_0_rgba(216,207,189,0.35)] lg:col-start-1 lg:row-start-1 lg:border-b-0 lg:border-r-0 lg:shadow-[inset_-20px_0_28px_-10px_rgba(168,158,142,0.14),inset_-4px_0_10px_rgba(255,252,246,0.5)] ${pageMinH}`}
        >
          <header>
            <p className="text-left font-[family-name:var(--font-handwriting)] text-[clamp(1.2rem,3.4vw,1.55rem)] font-semibold leading-tight text-[#4a453f]">
              {siteConfig.name}
            </p>
          </header>

          <div className="flex flex-1 flex-col justify-center py-8 lg:py-6">
            <h2
              key={i}
              className="flex flex-wrap items-start gap-x-5 gap-y-1 text-left md:gap-x-7 font-[family-name:var(--font-handwriting)] text-[clamp(1.65rem,4.8vw,2.45rem)] font-semibold leading-[1.2] tracking-[0.01em] text-[#2e2a26] animate-[bookCaption_440ms_ease-out_both]"
            >
              <span
                className="shrink-0 select-none font-semibold leading-none text-[clamp(2.05rem,5.8vw,3.35rem)] text-[#5a534d] pt-[0.12em]"
                aria-hidden
              >
                {"\u201c"}
              </span>
              <span className="min-w-0 flex-1">{caption}</span>
              <span
                className="shrink-0 self-end select-none font-semibold leading-none text-[clamp(2.05rem,5.8vw,3.35rem)] text-[#5a534d] pb-[0.1em]"
                aria-hidden
              >
                {"\u201d"}
              </span>
            </h2>
          </div>

          <footer className="flex justify-end pt-2">
            <div className="rounded-full border border-[#d4d1cc] bg-[#ebe8e3]/90 px-3 py-1 font-[family-name:var(--font-handwriting)] text-[13px] font-semibold tabular-nums text-[#3d3a37] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <span className="sr-only">Spread </span>
              {String(i + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
            </div>
          </footer>
        </article>

        {/* Reliure */}
        <div
          aria-hidden
          className="relative hidden min-h-0 shrink-0 overflow-visible lg:col-start-2 lg:row-start-1 lg:block lg:h-full lg:w-[34px]"
        >
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(214,208,196,0.55) 0%, rgba(188,180,168,0.42) 50%, rgba(205,198,186,0.5) 100%)",
              filter: "blur(0.2px)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-[1%] left-1/2 z-[1] w-[13px] -translate-x-1/2 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #ddd8cf 0%, #f7f4ee 18%, #fffdfb 38%, #faf7f2 58%, #ebe6de 82%, #c9c2b6 100%)",
              boxShadow:
                "4px 0 8px -2px rgba(255,252,248,0.85), -3px 0 6px -1px rgba(156,148,136,0.18), inset 3px 0 5px rgba(255,255,253,0.65), inset -3px 0 6px rgba(176,168,156,0.22)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-[6%] left-[calc(50%-3px)] z-[2] w-[2px] rounded-full opacity-70"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.55) 15%, rgba(255,255,255,0.2) 50%, transparent 100%)",
            }}
          />
        </div>

        <section
          className={`relative isolate min-h-0 min-w-0 overflow-hidden bg-[#3f3b37] shadow-[inset_18px_0_32px_-10px_rgba(120,106,94,0.22)] lg:col-start-3 lg:row-start-1 ${pageMinH}`}
        >
          {/* Une seule image « page suivante », toujours en dessous du feuillet */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
            <PhotoFill src={underPhoto.image} position={underPhoto.position} eager />
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-30 h-full w-[clamp(28px,5vw,48px)]"
            style={{
              background:
                "linear-gradient(90deg,rgba(88,78,68,0.28) 0%,rgba(130,118,106,0.14) 45%,transparent 94%)",
            }}
          />

          <div
            className="absolute inset-0 z-10 overflow-hidden"
            style={{
              perspective: "1600px",
              perspectiveOrigin: "left center",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="h-full w-full" style={{ transformStyle: "preserve-3d" }}>
              <div
                className="relative h-full w-full"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${angle}deg)`,
                  transformOrigin: "left center",
                  transition: instantReset ? "none" : `transform ${FLIP_MS}ms ${easeFlip}`,
                  WebkitTransition: instantReset ? "none" : `transform ${FLIP_MS}ms ${easeFlip}`,
                  willChange: flipMode !== "idle" ? "transform" : "auto",
                }}
                onTransitionEnd={onFlipFinish}
              >
                {/* Recto — cliché du spread actuel */}
                <div
                  className="absolute inset-0 overflow-hidden bg-[#3f3b37]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(0.5px)",
                  }}
                >
                  <PhotoFill src={frontPhoto.image} position={frontPhoto.position} eager />
                </div>

                {/* Verso — pas d’image : papier léger translucide, la suivante devient lisible sous le papier */}
                <div
                  className="absolute inset-0 flex items-stretch overflow-hidden bg-[rgba(246,243,237,0.78)] backdrop-blur-[0.35px]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg) translateZ(0.5px)",
                    backgroundBlendMode: "normal",
                    backgroundImage: `
                      linear-gradient(to right,
                        rgba(255,251,246,0.5) 0%,
                        rgba(239,231,219,0.35) 40%,
                        rgba(226,217,206,0.45) 100%
                      ),
                      repeating-linear-gradient(185deg,
                        transparent 0, transparent 2px,
                        rgba(206,193,174,0.09) 2px,
                        rgba(206,193,174,0.09) 3px
                      )
                    `,
                    boxShadow: "inset 4px 0 14px rgba(255,251,246,0.42), inset -3px 0 10px rgba(120,106,94,0.08)",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
        </div>
        </div>
      </div>
    </div>
  );
}

function PhotoFill({ src, position, eager }: { src: string; position?: string; eager?: boolean }) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="pointer-events-none h-full w-full object-cover object-center select-none block"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
