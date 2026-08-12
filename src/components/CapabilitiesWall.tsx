"use client";

import React, { useEffect, useRef } from "react";
import AbstractGlobe from "./AbstractGlobe";

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — REFINED ARCHITECTURAL SECTION
   Featuring Synchronized 3D Spatial System inside Three.js
   ───────────────────────────────────────────────────────────── */

export default function CapabilitiesWall() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Persistent ref handles
  const activeIndexRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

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
      className="relative w-full h-[88vh] min-h-[620px] md:min-h-[720px] max-h-[920px] bg-[#F4F3DC] text-[#2D151F] overflow-hidden border-b-3 border-[#2D151F] flex flex-col justify-between"
    >
      <style>{`
        .cw-noise-subtle {
          position: absolute; inset: 0; pointer-events: none; z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-repeat: repeat; background-size: 200px 200px;
          opacity: 0.035; mix-blend-mode: multiply;
        }
      `}</style>

      {/* Subtle Noise Texture */}
      <div className="cw-noise-subtle" />

      {/* ─── Top Header Mono Label Bar ─── */}
      <div className="relative z-30 w-full px-margin-mobile md:px-margin-desktop pt-8 md:pt-12 pb-4 flex items-center justify-between border-b border-[#2D151F]/15 font-label-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#2D151F]/70 font-semibold uppercase pointer-events-none">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A] animate-pulse" />
          <span>SERVICES &amp; CAPABILITIES</span>
        </div>
        <span>WBZ—GLOBAL INTELLIGENCE MATRIX</span>
      </div>

      {/* ─── 3D GLOBE NAVIGATION SYSTEM (FULL 3D SPATIAL SYNCHRONIZATION) ─── */}
      <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">
        <AbstractGlobe activeIndexRef={activeIndexRef} mouseRef={mouseRef} />
      </div>

      {/* ─── Bottom Status Indicator Bar ─── */}
      <div className="relative z-30 w-full px-margin-mobile md:px-margin-desktop pb-8 md:pb-10 pt-4 flex items-center justify-between border-t border-[#2D151F]/15 font-label-mono text-[10px] sm:text-xs text-[#2D151F]/50 font-semibold pointer-events-none">
        <div className="flex items-center gap-2">
          <span>GLOBAL INTELLIGENCE MATRIX</span>
          <span className="text-[#2D151F]/30">//</span>
          <span className="text-[#C0714A]">SYSTEM 04</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 opacity-60 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <span>DRAG TO ROTATE GLOBE</span>
        </div>
      </div>
    </section>
  );
}
