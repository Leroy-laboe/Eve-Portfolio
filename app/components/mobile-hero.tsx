"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { MediaTicket } from "./media-ticket";

/* ── Dot matrix data ── */
const FIGMA_COLS = 18;
// prettier-ignore
const figmaGrid = [
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
  0,0,0,0,0,1,1,1,1,0,1,1,1,1,0,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,1,1,1,1,0,1,1,1,1,1,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,
  0,0,0,0,1,1,1,1,1,0,1,1,1,1,0,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,
  0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,
  0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
];

function getAccentDotColor(i: number) {
  const row = Math.floor(i / FIGMA_COLS);
  const col = i % FIGMA_COLS;
  const isLeft = col < 9;
  if (row <= 6) return isLeft ? "#F24E1E" : "#FF7262";
  if (row <= 10) return isLeft ? "#A259FF" : "#1ABCFE";
  return "#0ACF83";
}

const figmaDotOrder = figmaGrid.reduce<number[]>((acc, val, i) => { if (val) acc.push(i); return acc; }, []);
const dotSequenceMap = new Map<number, number>();
figmaDotOrder.forEach((dotIndex, seqIndex) => dotSequenceMap.set(dotIndex, seqIndex));

/* ── Mobile Hero Layout ── */
export function MobileHero() {
  const [badgeTapped, setBadgeTapped] = useState(false);
  const [ticketTapped, setTicketTapped] = useState(false);
  const [vinylTapped, setVinylTapped] = useState(false);
  const [folderTapped, setFolderTapped] = useState(false);
  const [matrixTapped, setMatrixTapped] = useState(false);

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="lg:hidden flex flex-col items-center px-6 pt-6 pb-10 gap-8 md:pt-3 md:pb-12 md:gap-6 relative z-10">

      {/* Ligne décorative — à partir de tablette seulement (évite la surcharge sur téléphone) */}
      <motion.div
        className="hidden md:flex items-start justify-center w-full gap-4"
        {...fadeUp}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {/* Name badge — tap to toggle video */}
        <div
          className="flex flex-col items-center shrink-0 transition-transform duration-300 badge-swing -mt-10 ml-1"
          style={{ transform: badgeTapped ? "scale(1.05) rotate(1deg)" : "scale(1)" }}
          onPointerDown={(e) => { e.stopPropagation(); setBadgeTapped(t => !t); }}
        >
          <div className="w-[20px] h-[50px] bg-stone-800 relative shadow-sm">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.3) 2px, rgba(255,255,255,0.3) 3px)",
            }} />
          </div>
          <div className="rounded-xl w-[155px] -mt-4">
            <div className="rounded-xl p-[5px]" style={{
              background: "linear-gradient(170deg, #57534e 0%, #44403c 15%, #292524 60%, #1c1917 100%)",
              borderTop: "1.5px solid rgba(255,255,255,0.15)",
              borderBottom: "2px solid rgba(0,0,0,0.4)",
            }}>
              <div className="relative z-10 flex justify-center pt-1">
                <div className="w-6 h-[4px] rounded-full border border-stone-500/50" style={{ background: "linear-gradient(180deg, #1c1917, #292524)" }} />
              </div>
              <div className="rounded-lg overflow-hidden flex flex-col relative z-10">
                <div className="relative px-3 pt-3 pb-3" style={{ background: "linear-gradient(175deg, #6b6560 0%, #57534e 20%, #44403c 100%)" }}>
                  <div className="absolute inset-0 pointer-events-none opacity-[0.12]" style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }} />
                  <div className="relative z-10">
                    <h3 className="font-[family-name:var(--font-noto)] text-[27px] font-semibold leading-none tracking-[0.03em] text-white">{siteConfig.firstName}</h3>
                    <p className="mt-1.5 font-[family-name:var(--font-noto)] text-[8px] font-medium leading-relaxed tracking-[0.04em] text-white/65">
                      {siteConfig.subtitle}
                    </p>
                  </div>
                </div>
                <div className="px-3 pt-3 pb-3 flex flex-col items-center" style={{ background: "linear-gradient(180deg, #1c1917, #0c0a09)" }}>
                  <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-stone-600 relative" style={{ border: "2px solid #57534e" }}>
                    <img
                      src="/my_profile.png"
                      alt={siteConfig.fullName}
                      className="w-full h-full object-cover transition-opacity duration-300"
                      style={{ opacity: badgeTapped ? 0 : 1 }}
                      draggable={false}
                    />
                    <video
                      src="/badge-hover.mp4"
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                      style={{ opacity: badgeTapped ? 1 : 0 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Ticket + Vinyl stacked */}
        <div className="flex flex-col gap-4 mt-1">
          {/* Concert ticket — tap for shimmer */}
          <div
            className="w-[200px] rotate-[4deg] relative overflow-hidden transition-transform duration-300"
            style={{ transform: ticketTapped ? "scale(1.08) rotate(1deg)" : "rotate(4deg)" }}
            onPointerDown={(e) => { e.stopPropagation(); setTicketTapped(t => !t); }}
          >
            <MediaTicket className="block w-full rounded-sm shadow-md" />
            {ticketTapped && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute top-0 -left-full w-full h-full"
                  style={{
                    animation: "ticket-scan 2.2s ease-in-out infinite",
                    background: "linear-gradient(90deg, transparent 0%, rgba(255,100,100,0.08) 25%, rgba(255,200,50,0.12) 35%, rgba(100,255,150,0.12) 45%, rgba(255,255,255,0.3) 50%, rgba(100,180,255,0.12) 55%, rgba(200,100,255,0.12) 65%, rgba(255,100,150,0.08) 75%, transparent 100%)",
                    filter: "blur(1.5px)",
                  }}
                />
              </div>
            )}
          </div>

          {/* Vinyl card — tap to expand vinyl */}
          <div
            className="relative w-[145px] self-center -ml-2 cursor-pointer"
            onPointerDown={(e) => { e.stopPropagation(); setVinylTapped(t => !t); }}
          >
            <div className="absolute inset-x-0 top-[12px] flex justify-center z-10 pointer-events-none transition-all duration-500"
              style={{
                transform: vinylTapped ? "scale(1.8) translateY(-35px) translateX(-10px)" : "none",
                filter: vinylTapped ? "drop-shadow(0 12px 30px rgba(0,0,0,0.35))" : "none",
              }}
            >
              <img src="/Vinyl.png" alt="Vinyl record" className={`w-20 h-20 vinyl-spin ${vinylTapped ? "vinyl-spin-active" : ""}`} draggable={false} />
            </div>
            <div className="relative bg-white border border-editor-border rounded-xl shadow-sm flex flex-col items-center w-[145px] pt-7 pb-3">
              <div className="w-20 h-20" />
              <p className="font-[family-name:var(--font-noto)] text-[11px] text-stone-400 mt-1">Music & media</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Nom + baseline (+ portrait signature sur téléphone). Tablette : matrice · texte · dossier */}
      <motion.div
        className="flex flex-col items-center justify-center gap-5 w-full md:flex-row md:items-center md:gap-3"
        {...fadeUp}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        {/* Dot matrix — md+ */}
        <div
          className={`hidden md:block shrink-0 rounded-xl p-1.5 transition-all duration-300 cursor-pointer ${matrixTapped ? "dot-matrix-active" : ""}`}
          style={{
            background: "linear-gradient(160deg, #4a4a4a 0%, #3a3a3a 30%, #2d2d2d 100%)",
            boxShadow: matrixTapped
              ? "0 8px 25px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 20px rgba(162,89,255,0.3)"
              : "0 6px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
            transform: matrixTapped ? "scale(1.2) rotate(3deg)" : "scale(1)",
          }}
          onPointerDown={(e) => { e.stopPropagation(); setMatrixTapped(t => !t); }}
        >
          <div className="grid gap-[1.5px]" style={{ gridTemplateColumns: `repeat(${FIGMA_COLS}, 1fr)` }}>
            {figmaGrid.map((on, i) => {
              const seq = dotSequenceMap.get(i) ?? 0;
              const color = on ? getAccentDotColor(i) : "";
              return (
                <div
                  key={i}
                  className={`dot-led w-[3px] h-[3px] rounded-full${on ? " dot-on" : ""}`}
                  style={{
                    "--dot-color": color,
                    "--dot-delay": `${seq * 12}ms`,
                  } as React.CSSProperties}
                />
              );
            })}
          </div>
        </div>

        {/* Name + tagline + portrait compact (mobile uniquement) */}
        <div className="flex flex-col items-center order-first md:order-none">
          <div className="relative px-4 py-1">
            <span
              aria-hidden="true"
              className="absolute inset-x-1 top-1/2 -z-10 h-10 md:h-8 -translate-y-1/2 rotate-[-1deg] rounded-[48%] bg-[#DBB591]/45"
              style={{ clipPath: "polygon(4% 24%, 97% 12%, 93% 78%, 8% 88%)" }}
            />
          <h1
            className="mb-2 max-w-[100vw] whitespace-nowrap px-1 text-center font-[family-name:var(--font-noto)] text-[clamp(1.125rem,4.8vmin,2.4375rem)] font-semibold leading-[1.05] tracking-[0.04em] text-[#3f2a1b] md:mb-1.5 md:text-[clamp(1.5rem,3.6vw,2.4375rem)]"
          >
            {siteConfig.name}
          </h1>
          </div>
          <p className="relative px-3 font-[family-name:var(--font-noto)] text-[10px] uppercase tracking-[0.18em] text-[#5f5145] sm:text-[11px]" style={{ lineHeight: "1.8" }}>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 -z-10 h-2 rotate-[1deg] rounded-[48%] bg-[#E6C48F]/45"
              style={{ clipPath: "polygon(4% 30%, 97% 14%, 94% 78%, 8% 90%)" }}
            />
            I craft and communicate.
          </p>

          <div className="relative mt-6 md:hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rotate-[-4deg] rounded-[40%] bg-[#DBB591]/35"
              style={{ clipPath: "polygon(6% 18%, 94% 8%, 96% 82%, 10% 92%)" }}
            />
            <div className="relative rotate-[-2deg] shadow-[0_12px_28px_rgba(60,48,36,0.2)] ring-2 ring-white/95">
              <img
                src="/my_profile.png"
                alt={siteConfig.fullName}
                width={120}
                height={120}
                className="h-[120px] w-[120px] rounded-full border-2 border-[#c4a882]/60 object-cover"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Yellow folder — md+ */}
        <div
          className="hidden md:block shrink-0 w-[90px] h-[90px] relative transition-transform duration-300"
          style={{
            perspective: "500px",
            transform: folderTapped ? "scale(1.1) rotate(-2deg) translateY(-5px)" : "scale(1)",
          }}
          onPointerDown={(e) => { e.stopPropagation(); setFolderTapped(t => !t); }}
        >
          <img src="/mac-folder-back-opt.svg" alt="" className="absolute inset-0 w-full h-full z-0" draggable={false} />
          {/* Items that pop out on tap */}
          <img
            src="/Claude logo.svg"
            alt="Claude"
            className="absolute left-1/2 bottom-[30%] w-[40px] -translate-x-1/2 transition-all duration-500 ease-out z-10"
            style={{
              opacity: folderTapped ? 1 : 0,
              transform: folderTapped ? "translate(-50%, -55px) rotate(5deg)" : "translate(-50%, 0)",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.25))",
            }}
            draggable={false}
          />
          <img
            src="/mac-folder-front-opt.svg"
            alt="Folder"
            className="absolute inset-0 w-full h-full z-20 transition-transform duration-500 ease-out origin-bottom"
            style={{ transform: folderTapped ? "rotateX(-22deg)" : "none" }}
            draggable={false}
          />
        </div>
      </motion.div>
    </div>
  );
}
