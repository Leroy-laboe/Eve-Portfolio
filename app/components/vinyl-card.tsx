"use client";

import React from "react";

export function VinylCard() {
  return (
    <div className="hidden lg:block absolute left-[40px] top-[410px] z-30 transition-all duration-300 -rotate-[5deg] hover:rotate-[2deg] hover:scale-110 hover:-translate-y-5 group/vinyl hero-entrance" style={{ overflow: "visible", animation: "hero-slide-left 0.7s cubic-bezier(0.4,0,0.2,1) 2.5s both" }}>
      <div className="relative w-[240px]" style={{ overflow: "visible" }}>
        {/* Vinyl record — outside card, centered with margin */}
        <div className="absolute inset-x-0 top-[24px] flex justify-center z-10 pointer-events-none" style={{ overflow: "visible" }}>
          <img
            src="/Vinyl.png"
            alt="Vinyl record"
            className="w-36 h-36 vinyl-spin transition-all duration-500 ease-out group-hover/vinyl:scale-[2.3] group-hover/vinyl:-translate-y-[70px] group-hover/vinyl:-translate-x-[20px] group-hover/vinyl:drop-shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
            style={{ willChange: "transform" }}
            draggable={false}
          />
        </div>
        {/* Card */}
        {/* Rotating gradient border — visible on hover */}
        <div
          className="absolute inset-[-1px] rounded-2xl opacity-0 transition-opacity duration-400 group-hover/vinyl:opacity-100 pointer-events-none"
          style={{
            background: "conic-gradient(from var(--vinyl-angle), #39FF14, #FAEF5D, transparent, transparent, #39FF14)",
            animation: "vinyl-border-rotate 3s linear infinite",
          }}
        />
        <div className="relative bg-white border border-editor-border rounded-2xl shadow-sm flex flex-col items-center w-[240px] pt-6 pb-6">
          {/* Animated blobs — hidden by default, appear on hover */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none opacity-0 transition-opacity duration-500 ease-out group-hover/vinyl:opacity-100">
            <div className="vinyl-blob vinyl-blob-1" />
            <div className="vinyl-blob vinyl-blob-2" />
            <div className="vinyl-blob vinyl-blob-3" />
          </div>
          {/* Spacer matching default vinyl size */}
          <div className="relative z-[1] w-36 h-36" />
          {/* Info */}
          <div className="relative z-[1] mt-4 text-center">
            <p className="mb-1 font-[family-name:var(--font-noto)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8d5f35]">Media</p>
            <h3 className="mb-1 font-[family-name:var(--font-handwriting)] text-[28px] font-semibold leading-none text-[#3f2a1b]">Music & Media</h3>
            <p className="mb-1 font-[family-name:var(--font-noto)] text-[11px] font-medium text-stone-700">Live shows & podcasts</p>
            <p className="font-[family-name:var(--font-noto)] text-[12px] font-medium leading-snug text-stone-500">Stories through sound</p>
          </div>
        </div>
      </div>
    </div>
  );
}
