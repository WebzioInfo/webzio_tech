"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ThreeUniverse from "@/components/ThreeUniverse";
import CapabilitiesWall from "@/components/CapabilitiesWall";
import HeroSection from "@/components/HeroSection";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  // Email input and transmission status states
  const [email, setEmail] = useState("");
  const [transmissionStatus, setTransmissionStatus] = useState<
    "idle" | "transmitting" | "success" | "error"
  >("idle");

  const manifestoRef = useRef<HTMLElement | null>(null);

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

    // Synchronize Lenis with GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    lenis.on("scroll", ScrollTrigger.update);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // GSAP ScrollTrigger Masked Horizontal Reveal Timeline (Studio Freight / Locomotive Style)
    const ctx = gsap.context(() => {
      const headline = manifestoRef.current?.querySelector("h2");
      const lines = manifestoRef.current?.querySelectorAll(".manifesto-reveal-inner");
      if (!lines || lines.length === 0) return;

      // Initial state: 100% hidden behind left mask, offset -120px left, 0 opacity, 6px blur
      gsap.set(lines, {
        x: -120,
        clipPath: "inset(0% 100% 0% 0%)",
        opacity: 0,
        filter: "blur(6px)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headline || manifestoRef.current,
          start: "top 75%",
          end: "bottom 35%",
          scrub: 1,
        },
      });

      lines.forEach((line, index) => {
        tl.to(
          line,
          {
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
          },
          index * 0.4
        );
      });
    }, manifestoRef);

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", enterHandler);
        el.removeEventListener("mouseleave", leaveHandler);
      });
      ctx.revert();
      lenis.destroy();
      cancelAnimationFrame(rafId);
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
      {/* 1. Premium Editorial Hero */}
      <HeroSection />

      <main className="bg-[#2D151F]">
        {/* 2. Manifesto Section — Direct Continuation of Hero (#2D151F Continuous Canvas) */}
        <section ref={manifestoRef} className="py-20 md:py-36 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#F5F1E8] relative overflow-hidden">
          {/* Subtle architectural hairline divider */}
          <div className="w-full h-px bg-[#F5F1E8]/10 mb-16 md:mb-28" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
            <div className="md:col-span-8">
              <h2 className="font-display-hero text-4xl sm:text-[6vw] md:text-[7.5vw] leading-[0.88] text-[#F5F1E8] mb-12 md:mb-0 tracking-tight flex flex-col">
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block transform-gpu">WE DON'T</span>
                </span>
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block transform-gpu">FOLLOW</span>
                </span>
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block text-outline-cream italic transform-gpu">TRENDS.</span>
                </span>
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block transform-gpu">WE BUILD</span>
                </span>
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block transform-gpu">WHAT COMES</span>
                </span>
                <span className="manifesto-reveal-line overflow-hidden block py-0.5">
                  <span className="manifesto-reveal-inner block underline decoration-[3px] underline-offset-8 decoration-[#C0714A] transform-gpu">NEXT.</span>
                </span>
              </h2>
            </div>

            <div className="md:col-span-4 flex flex-col justify-end">
              <div className="border-l-2 border-[#C0714A]/40 pl-6 md:pl-8 py-2">
                <p className="font-body-lg text-body-lg text-[#F5F1E8]/80 mb-8 leading-relaxed">
                  Technology is our canvas. Code is our pigment. We refuse the
                  medium of the mundane to craft interfaces that command respect
                  and systems that redefine structural integrity.
                </p>

                <a
                  href="#"
                  className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#F5F1E8] text-[#2D151F] font-label-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-[#C0714A] hover:text-[#FFFFFF]"
                >
                  <span>Learn Our Ethos</span>
                  <span className="w-5 h-5 rounded-full bg-[#2D151F] text-[#F5F1E8] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#FFFFFF] group-hover:text-[#2D151F]">
                    <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                      <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.06z" />
                      <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom subtle architectural hairline transition to next section */}
          <div className="w-full h-px bg-[#F5F1E8]/10 mt-20 md:mt-32" aria-hidden="true" />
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
      </main>

      {/* Footer */}
      <footer className="w-full py-12 md:py-margin-desktop px-margin-mobile md:px-margin-desktop flex flex-col gap-gutter bg-on-background border-t-3 border-primary">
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
      </footer>
    </>
  );
}
