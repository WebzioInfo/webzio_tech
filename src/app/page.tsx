"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import EngineeringEcosystem from "@/components/EngineeringEcosystem";
import ClientStoriesWall from "@/components/ClientStoriesWall";
import CapabilitiesWall from "@/components/CapabilitiesWall";
import WhyWebzioWhoWeAre from "@/components/WhyWebzioWhoWeAre";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import HeroSection from "@/components/HeroSection";
import VenturesLeadership from "@/components/VenturesLeadership";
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
    (window as any).lenis = lenis;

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
      delete (window as any).lenis;
      lenis.destroy();
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "default";
    };
  }, []);

  return (
    <>
      {/* 1. Premium Editorial Hero */}
      <HeroSection />

      <main className="bg-[#2D151F]">
        {/* 2. Manifesto Section — Direct Continuation of Hero (#2D151F Continuous Canvas) */}
        <section ref={manifestoRef} className="pt-10 pb-20 md:py-36 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#F5F1E8] relative overflow-hidden">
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
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A] block mb-2">
                  YOUR VISION. OUR CODE.
                </span>
                <p className="font-body-lg text-body-lg text-[#F5F1E8]/80 mb-6 leading-relaxed">
                  We engineer digital products, custom software, and intelligent business solutions that turn ambitious ideas into scalable technology.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#F5F1E8] text-[#2D151F] font-label-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-[#C0714A] hover:text-[#FFFFFF]"
                  >
                    <span>Learn Our Ethos</span>
                    <span className="w-4 h-4 rounded-full bg-[#2D151F] text-[#F5F1E8] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#FFFFFF] group-hover:text-[#2D151F]">
                      <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 fill-current">
                        <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.06z" />
                        <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                      </svg>
                    </span>
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F5F1E8]/30 text-[#F5F1E8] font-label-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-[#F5F1E8]/10"
                  >
                    <span>Our Projects</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom subtle architectural hairline transition to next section */}
          <div className="w-full h-px bg-[#F5F1E8]/10 mt-20 md:mt-32" aria-hidden="true" />
        </section>

        {/* 3. Capabilities Wall */}
        <CapabilitiesWall />

        {/* 4. Why Webzio & Who We Are */}
        <WhyWebzioWhoWeAre />

        {/* 4.5. Ventures & Leadership (Executive Portfolios) */}
        <VenturesLeadership theme="dark" />

        {/* Flagship Digital Products & Platforms Ecosystem */}
        <section className="py-20 md:py-28 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] text-[#2D151F] border-t border-b border-[#2D151F]/10">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#2D151F]/10 pb-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
                    PROPRIETARY ECOSYSTEM
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#2D151F] tracking-tight">
                  Products &amp; <span className="text-[#C0714A] font-medium">Platforms</span>
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <p className="text-sm text-[#2D151F]/70 max-w-md">
                  Independent enterprise software, financial engines, developer utilities, and hardware platforms conceived, engineered, or operated across the Webzio ecosystem.
                </p>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors shrink-0"
                >
                  <span>Explore All Projects</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Aquzio",
                  category: "Water Manufacturing ERP",
                  desc: "ERP platform built for mineral-water manufacturing businesses, managing production counters, 20L jar tracking, distributor ledgers, and plant operations.",
                  subdomain: "https://aquzio.webziotech.in/",
                  detailHref: "/aquzio",
                  badge: "Enterprise SaaS",
                },
                {
                  title: "BillAura",
                  category: "Financial Systems",
                  desc: "High-volume billing automation engine designed to eliminate invoice processing lockups and accelerate month-end financial reconciliation.",
                  subdomain: "https://billaura.webziotech.in/",
                  detailHref: "/work/billaura",
                  badge: "FinTech Platform",
                },
                {
                  title: "ZioTools",
                  category: "Browser Utilities",
                  desc: "Privacy-first suite of 97+ online utilities running 100% in client memory with zero server uploads, offline PWA support, and sub-10ms tool execution.",
                  subdomain: "https://ziotools.webziotech.in/",
                  detailHref: "/work/ziotools",
                  badge: "Developer Suite",
                },
                {
                  title: "Syncmie",
                  category: "Smart Hardware",
                  desc: "Contactless smart NFC business cards with an interactive 3D Live Design Studio, enabling instant profile and contact sharing with a single smartphone tap.",
                  subdomain: "https://syncmie.webziotech.in/",
                  detailHref: "/work/syncmie",
                  badge: "NFC Platform",
                },
                {
                  title: "Taptch",
                  category: "Physical NFC & Profiles",
                  desc: "Premium physical NFC business and personal cards, combining physical matte PVC and metal cards with seamless digital identity experiences.",
                  subdomain: "https://www.taptch.com/",
                  detailHref: "https://www.taptch.com/",
                  isExternal: true,
                  badge: "Smart Hardware",
                },
                {
                  title: "Edrops",
                  category: "Logistics Platform",
                  desc: "Technology-driven drinking water delivery platform providing route optimization, on-demand dispatch, and regional distributor fulfillment.",
                  subdomain: "https://www.edrops.in/",
                  detailHref: "https://www.edrops.in/",
                  isExternal: true,
                  badge: "Water Logistics",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#2D151F]/10 hover:border-[#C0714A]/50 transition-all duration-300 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md hover:-translate-y-1"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold">
                        {item.badge}
                      </span>
                      <a
                        href={item.subdomain}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-[#2D151F]/60 hover:text-[#C0714A] transition-colors"
                        title={`Visit ${item.title} official website`}
                      >
                        ↗
                      </a>
                    </div>
                    <h3 className="text-xl font-semibold text-[#2D151F]">{item.title}</h3>
                    <p className="text-xs text-[#2D151F]/75 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-[#2D151F]/10 flex flex-col gap-2">
                    {item.isExternal ? (
                      <a
                        href={item.detailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors flex items-center justify-between"
                      >
                        <span>Visit Website</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link
                        href={item.detailHref}
                        className="text-xs font-mono uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors flex items-center justify-between"
                      >
                        <span>Read Deep-Dive</span>
                        <span>→</span>
                      </Link>
                    )}
                    <a
                      href={item.subdomain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-[#C0714A] hover:underline truncate"
                    >
                      {item.subdomain.replace("https://", "")}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder & Leadership Spotlight */}
        <section className="py-20 md:py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] border-b border-[#FAF8F3]/10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 shrink-0 rounded-2xl overflow-hidden border-2 border-[#FAF8F3]/20 shadow-2xl bg-[#FAF8F3]/5">
              <Image
                src="/images/founder/sanoof.jpg"
                alt="Mohammed Sanoof — Entrepreneur, Founder & CEO of Webzio Technology"
                fill
                className="object-cover object-top grayscale contrast-[1.12]"
                sizes="(max-width: 768px) 220px, 260px"
              />
            </div>

            <div className="flex flex-col gap-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2.5 self-center md:self-start bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
                  ENTREPRENEUR &bull; FOUNDER &amp; CEO &bull; TECHNOLOGY LEADER
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF8F3] tracking-tight leading-tight">
                Led by <span className="text-[#C0714A] font-medium">Mohammed Sanoof</span>
              </h2>

              <p className="text-sm sm:text-base text-[#FAF8F3]/80 max-w-2xl leading-relaxed">
                An entrepreneur passionate about building ventures, developing technology, and transforming ideas into meaningful digital products. Combining entrepreneurial thinking with a foundation in software engineering, he focuses on creating solutions that connect business vision with scalable technology.
              </p>

              {/* Education Pill */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-mono text-[#FAF8F3]/70 pt-1">
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                  <span className="text-[#C0714A] font-semibold">EDUCATION:</span>
                  <span>Manipal University — Currently pursuing a degree</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 bg-[#F4F3DC] text-[#2D151F] px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#FFFFFF] transition-colors"
                >
                  <span>Explore Founder Profile</span>
                  <span>→</span>
                </Link>
                <a
                  href="https://sanoof.webziotech.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#FAF8F3]/30 text-[#FAF8F3] px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#FAF8F3]/10 transition-colors"
                >
                  <span>Personal Portfolio</span>
                  <span>↗</span>
                </a>
                <a
                  href="https://www.instagram.com/bysanoof/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#FAF8F3]/70 hover:text-[#C0714A] transition-colors py-3"
                >
                  <span>@bysanoof</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Webzio Engineering Ecosystem */}
        <EngineeringEcosystem />

        {/* 5. Living Wall of Client Stories */}
        <ClientStoriesWall />

        {/* 6. Simple Infinite Client Logo Marquee */}
        <ClientLogoMarquee />

        {/* 7. Project Entry / Contact CTA Section */}
        <section className="bg-[#2D151F] text-[#F4F3DC] pt-12 md:pt-20 pb-16 md:pb-24 px-margin-mobile md:px-margin-desktop text-center overflow-hidden relative z-10 font-sans">
          {/* Floating Background Text */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none opacity-[0.025] select-none">
            <span className="font-mono text-[24vw] font-bold tracking-tighter uppercase text-[#F4F3DC]">
              BUILD
            </span>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-5 md:gap-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
              <span>LET&apos;S BUILD SOMETHING</span>
            </div>

            {/* Main Heading (Inter 600) */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold text-[#F4F3DC] tracking-tight leading-[1.15]">
              Have a project in mind?
            </h2>

            {/* Description (Inter 400) */}
            <p className="text-sm sm:text-base md:text-lg text-[#F4F3DC]/75 max-w-xl font-normal leading-relaxed">
              Tell us what you&apos;re building, what you need, or where you&apos;re stuck. We&apos;ll help you figure out the right digital solution.
            </p>

            {/* Primary Action Button -> Navigates to /contact */}
            <div className="pt-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3.5 bg-[#F4F3DC] text-[#2D151F] px-8 py-4 rounded-full font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold transition-all duration-300 ease-out hover:bg-[#FFFFFF] hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 active:scale-95 cursor-pointer min-h-[44px]"
              >
                <span>START A CONVERSATION</span>
                <span className="w-6 h-6 rounded-full bg-[#2D151F] text-[#F4F3DC] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 md:py-margin-desktop px-margin-mobile md:px-margin-desktop flex flex-col gap-gutter bg-on-background border-t-3 border-primary">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-12">
          <div className="relative w-full max-w-[280px] sm:max-w-[420px] md:max-w-[550px] lg:max-w-[650px] flex items-center justify-center md:justify-start">
            <Image
              src="/webzio-footer-logo.png"
              alt="Webzio Technology — Digital Product Engineering"
              width={650}
              height={180}
              className="w-full h-auto object-contain"
              style={{ width: "100%", height: "auto" }}
              priority
            />
          </div>
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8" aria-label="Footer Navigation">
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/work"
            >
              WORK
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/services"
            >
              SERVICES
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/about"
            >
              ABOUT
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/careers"
            >
              CAREERS
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/aquzio"
            >
              AQUZIO
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/founder"
            >
              FOUNDER
            </Link>
            <Link
              className="text-on-primary-fixed-variant font-label-mono hover:italic transition-all py-2 px-3"
              href="/contact"
            >
              CONTACT
            </Link>
          </nav>
        </div>

        {/* Dedicated Products & Subdomains Navigation for Cross-Property Authority */}
        <div className="pt-6 border-t border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-on-primary-fixed-variant/60 font-label-mono text-[11px] uppercase tracking-wider">
            Our Products //
          </span>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-center" aria-label="Webzio Digital Products & Platforms">
            <a href="https://aquzio.webziotech.in/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Aquzio (ERP) ↗
            </a>
            <a href="https://billaura.webziotech.in/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              BillAura (Billing) ↗
            </a>
            <a href="https://ziotools.webziotech.in/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              ZioTools (Utilities) ↗
            </a>
            <a href="https://syncmie.webziotech.in/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              SyncMie (NFC Cards) ↗
            </a>
            <a href="https://www.taptch.com/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Taptch (Smart Cards) ↗
            </a>
            <a href="https://www.edrops.in/" target="_blank" rel="noopener noreferrer" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Edrops (Water Delivery) ↗
            </a>
          </nav>
        </div>

        {/* Dedicated Services Sub-Architecture Navigation for Sitelinks & Deep Crawling */}
        <div className="pt-6 border-t border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-on-primary-fixed-variant/60 font-label-mono text-[11px] uppercase tracking-wider">
            Core Services //
          </span>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-center" aria-label="Core Engineering Services">
            <Link href="/services/web-development" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Web Development
            </Link>
            <Link href="/services/software-development" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Custom Software
            </Link>
            <Link href="/services/ai-development" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              AI Solutions
            </Link>
            <Link href="/services/saas-development" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              SaaS Development
            </Link>
            <Link href="/services/erp-solutions" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              ERP Systems
            </Link>
            <Link href="/services/business-automation" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Business Automation
            </Link>
            <Link href="/services/cloud-deployment" className="text-on-primary-fixed-variant/80 font-label-mono text-xs hover:text-on-primary-fixed-variant hover:underline transition-colors">
              Cloud Deployment
            </Link>
          </nav>
        </div>
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-0 pt-8 border-t border-primary/20 text-center md:text-left">
          <p className="text-on-primary-fixed-variant font-label-mono text-xs md:text-sm">
            © {new Date().getFullYear()} WEBZIO TECHNOLOGY. ALL RIGHTS RESERVED. BEYOND THE LINE.
          </p>

        </div>
      </footer>
    </>
  );
}
