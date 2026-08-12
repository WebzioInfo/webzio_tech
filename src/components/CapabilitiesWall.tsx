"use client";

import React, { useEffect, useRef } from "react";
import AbstractGlobe from "./AbstractGlobe";

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — SECTION WRAPPER
   
   Updated Interaction Architecture:
   - Completely removed scroll-linked rotation & GSAP ScrollTrigger pinning.
   - Page scrolling moves naturally through section without locking or hijacking.
   - Interactive 3D globe rotates via Desktop Mouse Drag & Mobile Touch Drag.
   - Native vertical touch scrolling remains 100% unimpeded.
   ───────────────────────────────────────────────────────────── */

export default function CapabilitiesWall() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Persistent ref handles
  const activeIndexRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Mouse tracking for subtle ambient tilt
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
      className="relative w-full h-screen bg-[#F4F3DC] text-[#2D151F] overflow-hidden border-b-3 border-[#2D151F]"
    >
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,800,900&display=swap');

        .cw-noise-subtle {
          position: absolute; inset: 0; pointer-events: none; z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-repeat: repeat; background-size: 200px 200px;
          opacity: 0.035; mix-blend-mode: multiply;
        }
      `}</style>

      {/* Subtle Noise Texture */}
      <div className="cw-noise-subtle" />

      {/* ─── 3D GLOBE NAVIGATION SYSTEM (DRAG ROTATION + NATIVE SCROLL) ─── */}
      <AbstractGlobe activeIndexRef={activeIndexRef} mouseRef={mouseRef} />

      {/* ─── Top Header Mono Label ─── */}
      <div className="absolute top-8 md:top-14 left-margin-mobile md:left-margin-desktop right-margin-mobile md:right-margin-desktop z-20 flex items-center justify-between border-b border-[#2D151F]/15 pb-4 font-label-mono text-xs tracking-widest text-[#2D151F]/70 font-semibold uppercase pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
          <span>SERVICES &amp; CAPABILITIES</span>
        </div>
        <span>WBZ—GLOBAL INTELLIGENCE MATRIX</span>
      </div>

      {/* ─── Bottom Status Indicator ─── */}
      <div className="absolute bottom-8 md:bottom-12 left-margin-mobile md:left-margin-desktop right-margin-mobile md:right-margin-desktop z-20 flex items-center justify-between border-t border-[#2D151F]/15 pt-4 font-label-mono text-xs text-[#2D151F]/50 font-semibold pointer-events-none">
        <span>GLOBAL INTELLIGENCE MATRIX</span>
        <span>DRAG TO ROTATE GLOBE</span>
      </div>
    </section>
  );
}
