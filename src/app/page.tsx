"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ThreeUniverse from "@/components/ThreeUniverse";
import CapabilitiesWall from "@/components/CapabilitiesWall";
import Lenis from "lenis";
import logoImg from "../../public/webzio-logo.png";

interface PremiumCTAProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  showArrow?: boolean;
}

function PremiumCTA({
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  showArrow = true,
}: PremiumCTAProps) {
  const baseStyle =
    "group inline-flex items-center justify-center gap-3.5 rounded-full font-label-mono text-[13px] tracking-wide uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer active:scale-95 select-none";

  const variants = {
    primary:
      "bg-[#2D151F] text-[#F4F3DC] border-2 border-[#2D151F] px-6 py-2.5 hover:bg-[#8B4D62] hover:border-[#8B4D62]",
    secondary:
      "bg-transparent text-[#2D151F] border-2 border-[#C5BFB0] px-6 py-2.5 hover:border-[#2D151F] hover:bg-[#2D151F]/5",
    text: "bg-transparent text-[#2D151F] py-2 hover:opacity-85",
  };

  const arrowBg = {
    primary: "bg-[#F4F3DC] text-[#2D151F]",
    secondary: "bg-[#2D151F] text-[#F4F3DC]",
    text: "bg-[#2D151F] text-[#F4F3DC]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      <span className="leading-none">{children}</span>
      {showArrow && (
        <span
          className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${arrowBg[variant]}`}
        >
          <svg
            viewBox="0 0 16 16"
            className="w-3 h-3 fill-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          >
            <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.06z" />
            <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
          </svg>
        </span>
      )}
    </button>
  );
}

export default function Home() {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const coordXRef = useRef<HTMLSpanElement | null>(null);
  const coordYRef = useRef<HTMLSpanElement | null>(null);
  const latencyRef = useRef<HTMLSpanElement | null>(null);

  // Email input and transmission status states
  const [email, setEmail] = useState("");
  const [transmissionStatus, setTransmissionStatus] = useState<
    "idle" | "transmitting" | "success" | "error"
  >("idle");

  useEffect(() => {
    // Custom crosshair cursor micro-interactions
    const elements = document.querySelectorAll(".cursor-crosshair");
    const enterHandler = () => {
      document.body.style.cursor = "crosshair";
    };
    const leaveHandler = () => {
      document.body.style.cursor = "default";
    };

    elements.forEach((el) => {
      el.addEventListener("mouseenter", enterHandler);
      el.addEventListener("mouseleave", leaveHandler);
    });

    // Global Lenis smooth scrolling configuration
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    let rafId: number;
    let lastUpdate = 0;
    function raf(time: number) {
      lenis.raf(time);

      // Technical coordinates micro-updates (direct DOM manipulation for performance)
      if (time - lastUpdate > 1200) {
        if (coordXRef.current) {
          coordXRef.current.textContent = (120 + Math.random() * 2.5).toFixed(1);
        }
        if (coordYRef.current) {
          coordYRef.current.textContent = (280 + Math.random() * 3.8).toFixed(1);
        }
        if (latencyRef.current) {
          latencyRef.current.textContent = (8.0 + Math.random() * 1.8).toFixed(1);
        }
        lastUpdate = time;
      }

      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Optimized GPU-accelerated scroll listener (runs on Lenis tick)
    const handleScroll = (e: any) => {
      const scrollY = e.scroll;
      if (heroSectionRef.current) {
        heroSectionRef.current.style.setProperty("--scroll-y", scrollY.toString());
      }
    };
    lenis.on("scroll", handleScroll);

    // Initial scroll sync
    if (heroSectionRef.current) {
      heroSectionRef.current.style.setProperty("--scroll-y", lenis.scroll.toString());
    }

    // Intersection Observer to reset/replay animation sequence on enter/exit
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          heroSectionRef.current?.classList.add("in-view");
        } else {
          heroSectionRef.current?.classList.remove("in-view");
        }
      },
      {
        threshold: 0,
      }
    );

    if (heroSectionRef.current) {
      observer.observe(heroSectionRef.current);
    }

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", enterHandler);
        el.removeEventListener("mouseleave", leaveHandler);
      });
      lenis.destroy();
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.body.style.cursor = "default";
    };
  }, []);

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setTransmissionStatus("error");
      setTimeout(() => setTransmissionStatus("idle"), 3000);
      return;
    }

    setTransmissionStatus("transmitting");
    setTimeout(() => {
      setTransmissionStatus("success");
      setEmail("");
      setTimeout(() => setTransmissionStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <>
      {/* TopNavBar */}
      <nav className="w-full flex justify-between items-center px-6 md:px-12 py-5 relative z-10 bg-[#F4F3DC]">
        <a
          href="#"
          className="flex items-center no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] opacity-0 animate-logo"
        >
          <Image
            src={logoImg}
            alt="Webzio International"
            priority
            className="h-[30px] sm:h-[38px] md:h-[44px] w-auto object-contain"
          />
        </a>
        <ul className="hidden md:flex gap-9 list-none font-inter">
          <li><a href="#" className="text-[14px] font-medium text-[#2D151F] tracking-[0.01em] hover:opacity-60 transition-opacity">Work</a></li>
          <li><a href="#" className="text-[14px] font-medium text-[#2D151F] tracking-[0.01em] hover:opacity-60 transition-opacity">Services</a></li>
          <li><a href="#" className="text-[14px] font-medium text-[#2D151F] tracking-[0.01em] hover:opacity-60 transition-opacity">Technology</a></li>
          <li><a href="#" className="text-[14px] font-medium text-[#2D151F] tracking-[0.01em] hover:opacity-60 transition-opacity">Products</a></li>
          <li><a href="#" className="text-[14px] font-medium text-[#2D151F] tracking-[0.01em] hover:opacity-60 transition-opacity">Company</a></li>
        </ul>
        <PremiumCTA variant="secondary" className="hidden md:inline-flex">
          START A PROJECT
        </PremiumCTA>
      </nav>

      {/* Border Line */}
      <div className="w-[calc(100%-48px)] md:w-[calc(100%-96px)] mx-6 md:mx-12 h-px bg-[#D8D3C8] relative z-10" />

      <main>
        {/* 1. Landing Experience */}
        <section
          ref={heroSectionRef}
          className="relative w-full flex flex-col items-center text-center px-6 min-h-[calc(100svh-71px)] md:min-h-[calc(100dvh-71px)] justify-center bg-[#F4F3DC] font-inter text-[#2D151F] overflow-hidden"
        >
          {/* Living Technical Background (6 Layers + Grids & Telemetry) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-0 animate-hero-bg">
            {/* Layer 1: Base Cream Background is handled by the parent container (#F4F3DC) */}

            {/* Layer 2: Large Accent Radial Glow (Top-Left) */}
            <div className="absolute -top-[30%] -left-[30%] w-[100%] h-[100%] rounded-full bg-[radial-gradient(circle,rgba(192,113,74,0.15)_0%,transparent_60%)] animate-ambient-left mix-blend-multiply" />

            {/* Layer 3: Secondary Radial Glow (Top-Right) */}
            <div className="absolute -top-[20%] -right-[20%] w-[90%] h-[90%] rounded-full bg-[radial-gradient(circle,rgba(139,77,98,0.12)_0%,transparent_70%)] animate-ambient-right mix-blend-multiply" />

            {/* Layer 4: Center Glow / Backlight (visually highlights typography) */}
            <div className="absolute top-1/2 left-1/2 w-[85%] h-[85%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,transparent_60%)] animate-ambient-breath" />

            {/* Layer 5: Edge Vignette Overlay */}
            <div className="absolute inset-0 bg-hero-vignette" />

            {/* Layer 6 / Grids: Large Engineering Grid */}
            <div
              className="absolute inset-0 bg-large-grid"
              style={{ transform: "translate(calc(var(--scroll-y, 0) * -0.02px), calc(var(--scroll-y, 0) * -0.01px))" }}
            />

            {/* Layer 6 / Grids: Micro Blueprint Grid */}
            {/* <div
              className="absolute inset-0 bg-micro-grid"
              style={{ transform: "translate(calc(var(--scroll-y, 0) * 0.02px), calc(var(--scroll-y, 0) * 0.01px))" }}
            /> */}

            {/* Coordinate Markers & Technical Widgets */}
            {/* Corner Registration Marks */}
            <svg className="absolute top-6 left-6 w-4 h-4 stroke-[#2D151F]/30" viewBox="0 0 16 16" fill="none">
              <path d="M0 16V0h16" strokeWidth="1.5" />
            </svg>
            <svg className="absolute top-6 right-6 w-4 h-4 stroke-[#2D151F]/30" viewBox="0 0 16 16" fill="none">
              <path d="M16 16V0H0" strokeWidth="1.5" />
            </svg>
            <svg className="absolute bottom-6 left-6 w-4 h-4 stroke-[#2D151F]/30" viewBox="0 0 16 16" fill="none">
              <path d="M0 0v16h16" strokeWidth="1.5" />
            </svg>
            <svg className="absolute bottom-6 right-6 w-4 h-4 stroke-[#2D151F]/30" viewBox="0 0 16 16" fill="none">
              <path d="M16 0v16H0" strokeWidth="1.5" />
            </svg>

            {/* Floating Telemetry Widget (Top-Left) */}
            {/* <div
              className="absolute top-12 left-12 font-label-mono text-[9px] text-[#2D151F]/40 flex items-center gap-2 select-none"
              style={{ transform: "translate(calc(var(--scroll-y, 0) * -0.04px), calc(var(--scroll-y, 0) * -0.02px))" }}
            >
              <span className="w-1.5 h-1.5 bg-[#8B4D62]/70 rounded-full animate-pulse-slow"></span>
              <span>SYS.LATENCY: <span ref={latencyRef}>9.8</span>ms</span>
              <span>[<span ref={coordXRef}>120.4</span>, <span ref={coordYRef}>280.9</span>]</span>
            </div> */}

            {/* Compass / Crosshair Telemetry Widget (Top-Right) */}
            {/* <div
              className="absolute top-12 right-12 font-label-mono text-[9px] text-[#2D151F]/40 flex items-center gap-3 select-none"
              style={{ transform: "translate(calc(var(--scroll-y, 0) * 0.04px), calc(var(--scroll-y, 0) * -0.02px))" }}
            >
              <span>REF_SYS: 0x9B42</span>
              <svg className="w-4 h-4 animate-rotate-slow stroke-[#2D151F]/30" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" strokeWidth="1" strokeDasharray="2 2" />
                <path d="M12 2v20M2 12h20" strokeWidth="1" />
              </svg>
            </div> */}

            {/* Grid Metrics Widget (Bottom-Left) */}
            {/* <div
              className="absolute bottom-24 left-12 font-label-mono text-[9px] text-[#2D151F]/40 flex items-center gap-2 select-none"
              style={{ transform: "translate(calc(var(--scroll-y, 0) * -0.03px), calc(var(--scroll-y, 0) * 0.03px))" }}
            >
              <span>GRID_ALIGN: AUTO</span>
              <span className="opacity-50">|</span>
              <span>SCALE: 1:100</span>
            </div> */}

            {/* Status Widget (Bottom-Right) */}
            {/* <div
            {/* Layer 6: Film Grain Noise Overlay (Reduced to 3% opacity for extra premium feel) */}
            <div className="absolute w-[110%] h-[110%] -top-[5%] -left-[5%] pointer-events-none opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')] animate-grain" />
          </div>

          {/* Main Content Wrapper (Shifted up slightly for better editorial balance) */}
          <div className="flex flex-col items-center z-10 -translate-y-8 md:-translate-y-16">
            <h1 className="font-display-hero font-bold leading-[1.0] uppercase tracking-[-0.03em] flex flex-col items-center select-none text-center">
              {/* Step 2: MAKE (Shifts vertically on scroll) */}
              <span
                className="block text-[clamp(45px,12.5vw,165px)] text-[#2D151F] overflow-hidden transition-transform duration-75 ease-out"
                style={{ transform: "translateY(calc(var(--scroll-y, 0) * 0.02px))" }}
              >
                <span className="hero-text-building">MAKE</span>
              </span>

              {/* Step 3: THINGS (Shifts vertically on scroll) */}
              <span
                className="block text-[clamp(45px,12.5vw,165px)] text-[#C0714A] overflow-hidden transition-transform duration-75 ease-out"
                style={{ transform: "translateY(calc(var(--scroll-y, 0) * 0.03px))" }}
              >
                <span className="hero-text-digital">THINGS</span>
              </span>

              {/* Step 4: WORK. (Shifts vertically on scroll) */}
              <span
                className="block text-[clamp(45px,12.5vw,165px)] text-[#2D151F] relative overflow-hidden transition-transform duration-75 ease-out"
                style={{ transform: "translateY(calc(var(--scroll-y, 0) * 0.04px))" }}
              >
                <span className="hero-text-infrastructure relative z-10">WORK.</span>
                <span className="hero-infrastructure-scanner z-20"></span>
              </span>
            </h1>

            {/* Step 5: Supporting Paragraph */}
            <p className="max-w-[420px] text-[clamp(15px,1.5vw,18px)] leading-[1.65] text-[#6B6558] mt-6 hero-paragraph text-center font-inter font-normal select-none">
              Less complexity. More impact.
            </p>
          </div>

          {/* Step 7: Buttons (Absolute Positioned in Bottom-Left, shifted up in tandem) */}
          <div className="absolute bottom-20 md:bottom-28 left-6 md:left-45 flex gap-4 flex-wrap hero-buttons z-10">
            <PremiumCTA variant="primary">
              START A PROJECT
            </PremiumCTA>
            <PremiumCTA variant="secondary" showArrow={false}>
              EXPLORE OUR WORK
            </PremiumCTA>
          </div>
        </section>

        {/* Border Line */}
        <div className="w-[calc(100%-48px)] md:w-[calc(100%-96px)] mx-6 md:mx-12 h-px bg-[#D8D3C8]" />

        {/* 2. Manifesto Section */}
        <section className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop bg-primary-container border-y-3 border-on-background">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-8">
              <h2 className="font-display-hero text-4xl sm:text-[6vw] md:text-[8vw] leading-[0.85] text-on-background mb-16">
                WE DON'T FOLLOW{" "}
                <span className="text-outline italic">TRENDS.</span>
                <br />
                WE BUILD WHAT COMES{" "}
                <span className=" decoration-border-weight-heavy">
                  NEXT.
                </span>
              </h2>
            </div>
            <div className="md:col-span-4 flex flex-col justify-end">
              <div className="border-l-3 border-on-background pl-8 py-4">
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                  Technology is our canvas. Code is our pigment. We refuse the
                  medium of the mundane to craft interfaces that command respect
                  and systems that redefine structural integrity.
                </p>
                <PremiumCTA variant="secondary">
                  LEARN OUR ETHOS
                </PremiumCTA>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Capabilities Wall */}
        <CapabilitiesWall />

        {/* 4. Technology Universe */}
        <section className="relative h-[600px] md:h-[1228px] w-full bg-surface overflow-hidden flex flex-col justify-center border-b-3 border-on-background">
          <div className="absolute inset-0 w-full h-full z-0">
            <ThreeUniverse />
          </div>
          <div className="relative z-10 px-margin-mobile md:px-margin-desktop pointer-events-none">
            <h3 className="font-display-hero text-5xl sm:text-[8vw] md:text-[10vw] text-on-background/10 uppercase select-none leading-none">
              ENGINEERING
              <br />
              <span className="ml-0 md:ml-[10vw]">SUPERIORITY</span>
            </h3>
          </div>
          <div className="absolute bottom-6 md:bottom-16 right-margin-mobile md:right-margin-desktop z-20 max-w-[calc(100%-48px)] md:max-w-sm text-on-background p-6 md:p-8 bg-white/10 backdrop-blur-md border-2 border-on-background">
            <p className="font-label-mono text-label-mono mb-4">
              [ INTERACTIVE CORE ]
            </p>
            <p className="font-body-md text-body-md">
              Our proprietary WEBZIO/OS stack leverages real-time spatial
              computing and edge-processed neural networks to deliver sub-10ms
              latencies across global clusters.
            </p>
          </div>
        </section>

        {/* 5. Case Studies */}
        <section className="bg-surface">
          {/* Case 01 */}
          <div className="group relative w-full h-auto md:h-screen border-b-3 border-on-background overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 h-[350px] md:h-full bg-secondary-container relative overflow-hidden">
              <Image
                className="object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                src="/ernad-showcase.png"
                alt="Ernad Beverages manufacturing ERP platform collage showing water bottling lines, automation dashboards, operator tablet interfaces, and industrial statistics."
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-on-background/20 mix-blend-multiply pointer-events-none"></div>
            </div>
            <div className="w-full md:w-1/2 h-auto md:h-full p-margin-mobile md:p-margin-desktop flex flex-col justify-between gap-8 md:gap-0">
              <div>
                <span className="font-label-mono text-label-mono mb-4 md:mb-8 block text-[#2D151F]/60 text-left">
                  01 / ERNAD BEVERAGES
                </span>
                <h4 className="font-headline-lg text-headline-lg-mobile md:text-headline-md leading-none mb-8 md:mb-12 text-left">
                  MANUFACTURING
                  <br />
                  ERP
                  <br />
                  PLATFORM
                </h4>
                <div className="flex gap-8 sm:gap-16 text-left">
                  <div>
                    <span className="block font-label-mono text-label-mono opacity-60 mb-2">
                      PRODUCTION
                    </span>
                    <span className="font-headline-md text-xl sm:text-2xl md:text-4xl font-bold block">
                      MONITORING
                    </span>
                  </div>
                  <div>
                    <span className="block font-label-mono text-label-mono opacity-60 mb-2">
                      INVENTORY
                    </span>
                    <span className="font-headline-md text-xl sm:text-2xl md:text-4xl font-bold block">
                      CONTROL
                    </span>
                  </div>
                </div>
              </div>
              <button className="w-fit px-12 py-6 border-3 border-on-background font-label-mono hover:bg-on-background hover:text-primary-container transition-all self-start md:self-end mt-8 md:mt-0 cursor-pointer">
                EXPLORE PROJECT
              </button>
            </div>
          </div>
        </section>

        {/* 6. Company Story */}
        <section className="py-16 md:py-32 bg-primary-container px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
            <div className="md:col-span-5 md:sticky md:top-32">
              <h5 className="font-label-mono text-label-mono uppercase tracking-widest mb-8">
                Established 2012
              </h5>
              <p className="font-display-hero text-4xl sm:text-5xl md:text-6xl text-on-background leading-tight mb-12">
                WE ARE THE ANOMALY IN THE MACHINE.
              </p>
              <div className="w-32 h-1 bg-tertiary"></div>
            </div>
            <div className="md:col-span-7 space-y-16 md:space-y-32 mt-12 md:mt-0">
              <div className="flex flex-col md:flex-row gap-8 items-end">
                <div className="w-full md:w-2/3 aspect-[4/5] bg-on-background relative overflow-hidden">
                  <Image
                    className="object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa9LJf2Drvk28rUTG3OvAY-twJjrA52qSqsjwdDHm4fzvCrqU2_9LH7lVdDgUF3LgzMMtidKQCBoEIuuRCp7I4Yvld20cc_6FpmRi3B7ppkby_e8BbhG-tIGt00wUTd9S2wSTltzcgGMTB_dnO1LgRFZyidZkKyDU8rFs7ch2Jt2VsNd-FIZLEqSng2w_KUa-SXL__bZtfhybKrRHAlGaWDdPHvQZFEqktTijzy2M_VjTDlQzhBkrBKPd3rDy2sNlU2B1tP-aPknk"
                    alt="A macro close-up of a high-tech custom circuit board with brushed copper traces and matte black substrates."
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <p className="md:w-1/3 font-body-md text-body-md italic border-b-2 border-on-background pb-4">
                  "Innovation is not an iteration of the past; it's a violent
                  departure from the comfortable."
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                <div className="space-y-4">
                  <h6 className="font-headline-md text-2xl font-bold">
                    THE LABORATORY
                  </h6>
                  <p className="font-body-md opacity-80">
                    Based in Los Angeles, we operate as a hybrid of a
                    skunkworks lab and a high-fashion atelier, merging extreme
                    tech with elite aesthetics.
                  </p>
                </div>
                <div className="space-y-4 pt-6 sm:pt-12">
                  <h6 className="font-headline-md text-2xl font-bold">
                    THE VISION
                  </h6>
                  <p className="font-body-md opacity-80">
                    We don't build for the average user. We build for the
                    architects of the future who require tools as sharp as their
                    vision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Project Entry (Invitation) */}
        <section className="bg-on-background text-primary-container py-20 md:py-48 px-margin-mobile md:px-margin-desktop text-center overflow-hidden relative">
          {/* Floating Background Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none opacity-[0.02]">
            <span className="font-display-hero text-[26vw] md:text-[22vw] whitespace-nowrap">
              CONTACT
            </span>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="font-label-mono text-label-mono uppercase tracking-[0.8em] mb-12 block">
              Secure Initiation
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-headline-lg-mobile md:text-[80px] mb-16 leading-none">
              READY TO BREACH THE STATUS QUO?
            </h2>

            <form
              onSubmit={handleTransmit}
              className="flex flex-col md:flex-row gap-6 justify-center items-center"
            >
              <div className="relative w-full md:w-96">
                <input
                  className="w-full bg-transparent border-b-3 border-primary-container p-6 font-label-mono text-xl focus:outline-none focus:border-tertiary transition-colors"
                  placeholder="YOUR_IDENTITY@DOMAIN.SYS"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={transmissionStatus === "transmitting"}
                />
                {transmissionStatus === "success" && (
                  <span className="absolute left-0 bottom-[-24px] text-xs font-label-mono text-green-400">
                    [ TRANSMISSION SECURED. SECURE CHANNEL OPEN ]
                  </span>
                )}
                {transmissionStatus === "error" && (
                  <span className="absolute left-0 bottom-[-24px] text-xs font-label-mono text-error">
                    [ TRANSMISSION ERROR: INVALID SECURE IDENTITY ]
                  </span>
                )}
              </div>
              <button
                type="submit"
                disabled={transmissionStatus === "transmitting"}
                className="w-full md:w-auto px-16 py-6 bg-primary-container text-on-background font-headline-md text-xl hover:bg-tertiary hover:text-white transition-all transform hover:-translate-y-2 cursor-pointer disabled:opacity-50"
              >
                {transmissionStatus === "transmitting"
                  ? "TRANSMITTING..."
                  : "TRANSMIT"}
              </button>
            </form>

          </div>
        </section>
      </main >

      {/* Footer */}
      < footer className="w-full py-12 md:py-margin-desktop px-margin-mobile md:px-margin-desktop flex flex-col gap-gutter bg-on-background border-t-3 border-primary" >
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-12">
          <div className="font-display-hero text-center text-display-hero uppercase tracking-tighter leading-none text-primary-container">
            WEBZIO
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="#"
            >
              TERMINAL
            </a>
            <a
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="#"
            >
              PRIVACY
            </a>
            <a
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="#"
            >
              ENCRYPT
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-0 pt-8 border-t border-primary/20 text-center md:text-left">
          <p className="text-on-primary-fixed-variant font-label-mono text-xs md:text-sm">
            ©2024 WEBZIO TECH. ALL RIGHTS RESERVED. BEYOND THE LINE.
          </p>
          <div className="flex gap-4 items-center justify-center">
            <span className="material-symbols-outlined text-primary-container">
              sensors
            </span>
            <span className="font-label-mono text-primary-container text-xs md:text-sm">
              V.01-ALPHA-CORE
            </span>
          </div>
        </div>
      </footer >
    </>
  );
}
