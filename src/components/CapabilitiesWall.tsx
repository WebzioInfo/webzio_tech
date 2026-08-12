"use client";

import React, { useEffect, useRef, useState } from "react";
import AbstractGlobe from "./AbstractGlobe";

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — 3D GLOBE SERVICE SECTION
   
   Rebuilt to match the exact reference layout & interaction:
   - Large centered 3D wireframe globe (42–48vw desktop width).
   - One visible front-most service label at a time.
   - Left & right "DRAG TO ROTATE" indicators with curved arrows.
   - Top & bottom editorial status framing.
   - Zero UI blocking & natural page scrolling.
   ───────────────────────────────────────────────────────────── */

export default function CapabilitiesWall() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);

  // Mouse tracking for ambient tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[90vh] min-h-[620px] md:min-h-[720px] max-h-[920px] bg-[#F4F3DC] text-[#2D151F] overflow-hidden border-b border-[#2D151F]/15 flex flex-col justify-between select-none"
    >
      {/* Subtle Noise Overlay */}
      <style>{`
        .cw-noise-subtle {
          position: absolute; inset: 0; pointer-events: none; z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-repeat: repeat; background-size: 200px 200px;
          opacity: 0.035; mix-blend-mode: multiply;
        }
      `}</style>
      <div className="cw-noise-subtle" />

      {/* ─── 1. TOP HEADER MONO LABEL BAR ─── */}
      <div className="relative z-30 w-full px-margin-mobile md:px-margin-desktop pt-8 md:pt-10 pb-4 flex items-center justify-between border-b border-[#2D151F]/15 font-sans text-[11px] sm:text-xs tracking-[0.2em] text-[#2D151F]/70 font-semibold uppercase pointer-events-none">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
          <span>SERVICES &amp; CAPABILITIES</span>
        </div>

      </div>

      {/* ─── 2. CENTER VISUAL CANVAS & DRAG INDICATORS ─── */}
      <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">

        {/* Left Drag Indicator */}
        <div className="hidden lg:flex absolute left-[8%] top-1/2 -translate-y-1/2 flex-col items-center gap-2.5 pointer-events-none z-20 text-[#2D151F]/60">
          <svg width="42" height="24" viewBox="0 0 42 24" fill="none" className="stroke-current stroke-[1.5]">
            <path d="M12 4C24 4 36 12 36 20" strokeLinecap="round" />
            <path d="M16 1L10 4L16 8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">
            DRAG TO ROTATE
          </span>
        </div>

        {/* 3D Interactive Globe Container (42-48vw Desktop Target) */}
        <div className="w-full h-full max-w-[1000px] max-h-[750px] relative flex items-center justify-center">
          <AbstractGlobe mouseRef={mouseRef} autoRotate={autoRotate} />
        </div>

        {/* Right Drag Indicator */}
        <div className="hidden lg:flex absolute right-[8%] top-1/2 -translate-y-1/2 flex-col items-center gap-2.5 pointer-events-none z-20 text-[#2D151F]/60">
          <svg width="42" height="24" viewBox="0 0 42 24" fill="none" className="stroke-current stroke-[1.5]">
            <path d="M30 4C18 4 6 12 6 20" strokeLinecap="round" />
            <path d="M26 1L32 4L26 8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">
            DRAG TO ROTATE
          </span>
        </div>

      </div>

      {/* ─── 3. BOTTOM STATUS BAR & AUTO ROTATE TOGGLE ─── */}
      <div className="relative z-30 w-full px-margin-mobile md:px-margin-desktop pb-8 md:pb-10 pt-4 flex items-center justify-between  border-[#2D151F]/15 font-sans text-[11px] sm:text-xs text-[#2D151F]/60 font-semibold uppercase">

        {/* Left Status Label */}


        {/* Right Interactive Auto-Rotate Control */}
        <button
          onClick={() => setAutoRotate((prev) => !prev)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#2D151F]/5 transition-colors cursor-pointer"
          title="Toggle Globe Auto Rotation"
        >
          <svg
            className={`w-3.5 h-3.5 text-[#C0714A] transition-transform duration-700 ${autoRotate ? "animate-spin" : ""
              }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            style={{ animationDuration: "6s" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-[#2D151F]/70">
            AUTO ROTATE
          </span>
          <span
            className={`font-sans text-[11px] uppercase font-bold tracking-wider ${autoRotate ? "text-[#C0714A]" : "text-[#2D151F]/40"
              }`}
          >
            {autoRotate ? "ON" : "OFF"}
          </span>
        </button>

      </div>
    </section>
  );
}
