"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CapabilitiesWall() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
        } else {
          setIsActive(false);
        }
      },
      {
        threshold: 0.15, // Triggers earlier to ensure it plays nicely on re-enter
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    let animationFrameId: number;
    const updateScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const offset = rect.top - windowHeight / 2;
        const normalizedOffset = offset / windowHeight;
        sectionRef.current.style.setProperty('--scroll-offset', normalizedOffset.toString());
      }
      animationFrameId = requestAnimationFrame(updateScroll);
    };
    updateScroll();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden border-b-3 border-[#1C0609] h-[65vh] md:h-screen min-h-[480px] md:min-h-[850px] ${isActive ? "cw-active" : ""}`}
      style={{
        background: "#1C0609",
        perspective: "1200px",          // Enables 3D depth projection for children
        transformStyle: "preserve-3d", // Allows 3D child transformations
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&family=Space+Mono:wght@400;700&display=swap');

        .cw-hero { font-family: 'Barlow Condensed', sans-serif; }
        .cw-mono  { font-family: 'Space Mono', monospace; }

        /* noise */
        .cw-noise {
          position: absolute; inset: 0; pointer-events: none; z-index: 2;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-repeat: repeat; background-size: 200px 200px;
          opacity: 0.07; mix-blend-mode: overlay;
        }

        /* crosshair plus */
        .cw-plus { position: absolute; width: 16px; height: 16px; pointer-events: none; z-index: 20; }
        .cw-plus::before, .cw-plus::after { content: ''; position: absolute; background: #E5E1D5; }
        .cw-plus::before { width: 1.5px; height: 100%; left: 50%; transform: translateX(-50%); }
        .cw-plus::after  { height: 1.5px; width: 100%; top: 50%; transform: translateY(-50%); }

        .cw-dotv {
          position: absolute; width: 1px;
          background: repeating-linear-gradient(
            to bottom,
            rgba(229,225,213,0.55) 0, rgba(229,225,213,0.55) 3px,
            transparent 3px, transparent 7px
          );
          pointer-events: none;
        }

        /* Performance Optimized CSS Group Animations */
        .cw-group {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transform-style: preserve-3d;
          opacity: 0;
          will-change: transform, opacity;
          backface-visibility: hidden;
        }

        /* Group 1: Technical Labels & Footer - Fade in & subtle slide up */
        .cw-group-labels {
          transform: translate3d(0, 15px, 0);
        }
        .cw-active .cw-group-labels {
          animation: cwFadeIn 450ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        /* Group 2: Large Typography - 3D Depth Explosion (fly-in along Z-axis) */
        .cw-group-type {
          transform: translate3d(0, 0, -600px);
        }
        .cw-active .cw-group-type {
          animation: cwDepthExplosion 850ms cubic-bezier(0.25, 1.15, 0.5, 1) 150ms forwards;
        }

        /* Group 3: Decorative Elements - Scale, translate and fade-in */
        .cw-group-shapes {
          transform: translate3d(0, 0, -350px) scale(0.9);
        }
        .cw-active .cw-group-shapes {
          animation: cwShapeExplosion 850ms cubic-bezier(0.25, 1.15, 0.5, 1) 350ms forwards;
        }

        @keyframes cwFadeIn {
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes cwDepthExplosion {
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes cwShapeExplosion {
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
      `}</style>

      {/* ── NOISE ── */}
      <div className="cw-noise" />

      {/* ── GROUP 1: TECHNICAL LABELS & FOOTER (Desktop only) ── */}
      <div className="cw-group cw-group-labels hidden md:block">
        {/* Horizontal rule */}
        <div style={{
          position: "absolute", bottom: 25, left: 0, right: 0,
          height: 1, background: "rgba(229,225,213,0.18)", zIndex: 10,
        }} />

        {/* Dotted vertical line center-top */}
        <div className="cw-dotv" style={{
          left: "50%", top: 19, height: 47, zIndex: 10,
        }} />

        {/* Small mono label */}
        <div className="cw-mono" style={{
          position: "absolute", top: 17, left: "4vw", zIndex: 15,
          fontSize: 12, letterSpacing: "0.18em", lineHeight: 1.85,
          color: "rgba(229,225,213,0.6)", textTransform: "uppercase",
        }} >
          CORE COMPETENCIES
        </div>

        {/* Footer bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 36, display: "flex", alignItems: "center",
          padding: "0 28px", zIndex: 30,
        }}>
          <div className="cw-mono" style={{
            marginLeft: "auto", display: "flex", alignItems: "center", gap: 10,
            fontSize: 8.5, letterSpacing: "0.18em",
            color: "rgba(229,225,213,0.45)",
          }}>
            <span>01</span>
            <div style={{ width: 36, height: 1, background: "rgba(229,225,213,0.35)" }} />
            <span>05</span>
          </div>
        </div>
      </div>

      {/* ── GROUP 2: LARGE TYPOGRAPHY (Desktop only) ── */}
      <div className="cw-group cw-group-type hidden md:block">
        {/* "E" — outlined */}
        <div className="cw-hero" style={{
          position: "absolute", top: "5vh", left: "2vw",
          fontSize: "clamp(120px, 13vw, 240px)", fontWeight: 800, lineHeight: 1,
          color: "transparent",
          transform: "rotate(-7deg) translateX(calc(var(--scroll-offset, 0) * 80px))", transformOrigin: "right bottom",
          WebkitTextStroke: "1.8px rgba(229,225,213,0.75)",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          E
        </div>

        {/* "COMMERCE" — outlined */}
        <div className="cw-hero" style={{
          position: "absolute", top: "5vh", left: "8.6vw",
          fontSize: "clamp(120px, 13vw, 240px)", fontWeight: 800, lineHeight: 1,
          letterSpacing: "-0.01em", whiteSpace: "nowrap",
          color: "transparent",
          transform: "rotate(-7deg) translateX(calc(var(--scroll-offset, 0) * 80px))", transformOrigin: "left bottom",
          WebkitTextStroke: "1.8px rgba(229,225,213,0.75)",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          COMMERCE
        </div>

        {/* "AUTOMATION" — solid filled */}
        <div className="cw-hero" style={{
          position: "absolute", top: "17vh",
          left: 150, right: 0,
          paddingLeft: "7.6vw",
          fontSize: "clamp(140px, 15vw, 280px)", fontWeight: 900, lineHeight: 1,
          letterSpacing: "-0.01em", whiteSpace: "nowrap",
          color: "#E5E1D5",
          transform: "rotate(calc(9deg + var(--scroll-offset, 0) * 2deg))", transformOrigin: "left bottom",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          AUTOMATION
        </div>

        {/* "WEB SOLUTIONS" — italic outlined, rotated */}
        <div className="cw-hero" style={{
          position: "absolute", bottom: "9vh", left: "10vw",
          fontSize: "clamp(80px, 9vw, 160px)", fontWeight: 900, fontStyle: "",
          lineHeight: 0.88, letterSpacing: "-0.01em",
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(229,225,213,0.5)",
          transform: "rotate(-9deg) translate(calc(var(--scroll-offset, 0) * 50px), calc(var(--scroll-offset, 0) * 30px))", transformOrigin: "left bottom",
          whiteSpace: "nowrap",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          WEB<br />SOLUTIONS
        </div>

        {/* "ERP" — solid filled */}
        <div className="cw-hero" style={{
          position: "absolute", bottom: "7.5vh", right: "25.5vw",
          fontSize: "clamp(90px, 10vw, 160px)", fontWeight: 900, lineHeight: 1,
          color: "#E5E1D5",
          transform: "translateX(calc(var(--scroll-offset, 0) * 40px))",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          ERP
        </div>

        {/* "SEO" — solid filled */}
        <div className="cw-hero" style={{
          position: "absolute", bottom: "49vh", left: "65vw",
          fontSize: "clamp(345px, 9vw, 160px)", fontWeight: 900, fontStyle: "",
          lineHeight: 0.88, letterSpacing: "-0.01em",
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(229,225,213,0.5)",
          transform: "rotate(-23deg) translateY(calc(var(--scroll-offset, 0) * 60px))", transformOrigin: "left bottom",
          whiteSpace: "nowrap",
          userSelect: "none", pointerEvents: "none", zIndex: 15,
          willChange: "transform",
        }} >
          SEO
        </div>
      </div>

      {/* ── GROUP 3: DECORATIVE SHAPES (Desktop only) ── */}
      <div className="cw-group cw-group-shapes hidden md:block">
        {/* Cream rect top-right (sits behind the "1") */}
        <div style={{
          position: "absolute", top: 0, right: 145,
          width: 95, height: 60,
          background: "#E5E1D5", zIndex: 20,
          transformOrigin: "right top",
          transform: "rotate(calc(var(--scroll-offset, 0) * 10deg))",
          willChange: "transform",
        }} />

        {/* Half-circle bottom-left */}
        <div style={{
          position: "absolute", bottom: -110, left: -150,
          width: 360, height: 360, borderRadius: "50%",
          background: "#E5E1D5", zIndex: 20,
          transformOrigin: "left bottom",
          transform: "rotate(calc(var(--scroll-offset, 0) * -10deg))",
          willChange: "transform",
        }} />

        {/* Diagonal wedge bottom-right */}
        <div style={{
          position: "absolute", bottom: 0, right: 0,
          width: 420, height: "100%",
          background: "#E5E1D5",
          clipPath: "polygon(55% 100%, 100% 40%, 100% 100%)",
          zIndex: 20,
          transformOrigin: "right bottom",
          transform: "rotate(calc(var(--scroll-offset, 0) * 10deg))",
          willChange: "transform",
        }} />

        {/* ERP outlined box */}
        <div style={{
          position: "absolute", bottom: 60, right: 435,
          width: 330, height: 162,
          border: "1.5px solid #E5E1D5",
          zIndex: 20,
          transformOrigin: "right bottom",
          transform: "rotate(calc(var(--scroll-offset, 0) * -5deg))",
          willChange: "transform",
        }} />

        {/* ERP arrow notch */}
        <div style={{
          position: "absolute", bottom: 60, right: 370,
          width: 0, height: 0,
          borderTop: "81px solid transparent",
          borderBottom: "81px solid transparent",
          borderLeft: "50px solid #E5E1D5",
          zIndex: 20,
          transformOrigin: "right bottom",
          transform: "rotate(calc(var(--scroll-offset, 0) * 5deg))",
          willChange: "transform",
        }} />
      </div>

      {/* ── MOBILE LAYOUT (Only visible on mobile screens) ── */}
      <div className="md:hidden relative w-full h-full flex flex-col justify-between p-6 z-10 text-[#E5E1D5] font-inter">
        {/* Header */}
        <div className="flex justify-between items-center pt-2 border-b border-[#E5E1D5]/10 pb-3">
          <span className="cw-mono text-[10px] tracking-[0.2em] text-[#E5E1D5]/60 uppercase">CORE COMPETENCIES</span>
          <span className="cw-mono text-[10px] text-[#E5E1D5]/40">[ 01 / 05 ]</span>
        </div>

        {/* Typography Stack */}
        <div className="flex flex-col justify-center gap-4 my-auto">
          <div className="cw-hero text-[11vw] sm:text-[9vw] font-extrabold tracking-tight text-transparent uppercase select-none leading-none" style={{ WebkitTextStroke: "1px rgba(229,225,213,0.55)" }}>
            COMMERCE
          </div>
          <div className="cw-hero text-[11vw] sm:text-[9vw] font-black tracking-tighter text-[#E5E1D5] uppercase select-none leading-none">
            AUTOMATION
          </div>
          <div className="cw-hero text-[11vw] sm:text-[9vw] font-black tracking-tight text-transparent italic uppercase select-none leading-none" style={{ WebkitTextStroke: "1px rgba(229,225,213,0.4)" }}>
            WEB SOLUTIONS
          </div>
          <div className="cw-hero text-[11vw] sm:text-[9vw] font-extrabold tracking-tight text-[#E5E1D5] uppercase select-none leading-none">
            ERP
          </div>
          <div className="cw-hero text-[11vw] sm:text-[9vw] font-extrabold tracking-wider text-transparent uppercase select-none leading-none" style={{ WebkitTextStroke: "1px rgba(229,225,213,0.4)" }}>
            SEO
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E5E1D5]/10 pt-3 pb-4 flex justify-between cw-mono text-[9px] text-[#E5E1D5]/40">
          <span>SYS_MODE: COMP.MATRIX</span>
          <span>V.01-M-RESP</span>
        </div>
      </div>
    </section>
  );
}
