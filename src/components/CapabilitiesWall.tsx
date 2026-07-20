"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AbstractGlobe from "./AbstractGlobe";

/* ─────────────────────────────────────────────────────────────
   GLOBAL INTELLIGENCE MATRIX — SECTION WRAPPER
   
   Architecture:
   - Direct static import of AbstractGlobe (React.memo guarded).
   - GSAP ScrollTrigger pins section and updates activeIndexRef ONLY.
   - Stepped float index with 48% dwell hold time per service (~600ms settle pause).
   - Zero React state updates on scroll.
   ───────────────────────────────────────────────────────────── */

const TOTAL_SERVICES = 9;

/**
 * Maps raw scroll progress (0..1) into a stepped float index.
 * 48% reading pause plateau per service (~600ms settle pause) followed by
 * magnetic cubic in-out transition to the next capability position.
 */
function getSteppedFloatIndex(
  progress: number,
  totalCount: number
): number {
  const S = totalCount - 1;
  const totalScaled = progress * S;
  const currentStep = Math.floor(totalScaled);
  if (currentStep >= S) return S;

  const stepProgress = totalScaled - currentStep;
  const HOLD_RATIO = 0.48; // 48% dwell hold time pause per service

  if (stepProgress <= HOLD_RATIO) return currentStep;

  const moveProgress = (stepProgress - HOLD_RATIO) / (1 - HOLD_RATIO);
  const easedMove =
    moveProgress < 0.5
      ? 4 * moveProgress * moveProgress * moveProgress
      : 1 - Math.pow(-2 * moveProgress + 2, 3) / 2;

  return currentStep + easedMove;
}

export default function CapabilitiesWall() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Persistent ref handles (zero re-renders)
  const activeIndexRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    console.log("[LIFECYCLE] CapabilitiesWall parent mounted");
    return () => {
      console.log("[LIFECYCLE] CapabilitiesWall parent unmounted");
    };
  }, []);

  // Mouse tracking via ref
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // GSAP ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=380%",
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const floatIndex = getSteppedFloatIndex(
            self.progress,
            TOTAL_SERVICES
          );
          const nextIndex = Math.round(floatIndex);
          if (activeIndexRef.current !== nextIndex) {
            activeIndexRef.current = nextIndex;
            console.log("[LIFECYCLE] activeIndex changed:", nextIndex);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F2EEE4] text-[#2D151F] overflow-hidden border-b-3 border-[#2D151F]"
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

      {/* ─── 3D GLOBE NAVIGATION SYSTEM ─── */}
      <AbstractGlobe activeIndexRef={activeIndexRef} mouseRef={mouseRef} />

      {/* ─── Top Header Mono Label ─── */}
      <div className="absolute top-8 md:top-14 left-margin-mobile md:left-margin-desktop right-margin-mobile md:right-margin-desktop z-20 flex items-center justify-between border-b border-[#2D151F]/15 pb-4 font-label-mono text-xs tracking-widest text-[#2D151F]/70 font-semibold uppercase">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
          <span>SERVICES &amp; CAPABILITIES</span>
        </div>
        <span>WBZ—GLOBAL INTELLIGENCE MATRIX</span>
      </div>

      {/* ─── Bottom Status Indicator ─── */}
      <div className="absolute bottom-8 md:bottom-12 left-margin-mobile md:left-margin-desktop right-margin-mobile md:right-margin-desktop z-20 flex items-center justify-between border-t border-[#2D151F]/15 pt-4 font-label-mono text-xs text-[#2D151F]/50 font-semibold">
        <span>GLOBAL INTELLIGENCE MATRIX</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
