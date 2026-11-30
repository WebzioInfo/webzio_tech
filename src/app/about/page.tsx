"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      {/* Dynamic Navbar */}
      <InternalNavbar active="about" />

      {/* =========================================================
          SECTION 01 — HERO (Quiet & Human Opening)
         ========================================================= */}
      <header className="relative w-full pt-36 sm:pt-48 pb-20 sm:pb-28 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC]">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          
          {/* Eyebrow Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/50">
              ABOUT WEBZIO
            </span>
          </motion.div>

          {/* Refined Inter Headline (font-weight: 500) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            We build digital <br />
            <span className="font-medium text-[#C0714A]">things that matter.</span>
          </motion.h1>

          {/* Human Subtitle (1-2 lines) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/75 font-normal leading-relaxed max-w-2xl pt-2"
          >
            Webzio is a digital studio focused on building useful websites, software, and digital products for real businesses.
          </motion.p>

        </div>
      </header>

      {/* =========================================================
          SECTION 02 — 2025 THE BEGINNING
         ========================================================= */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 flex flex-col gap-1">
            <span className="font-sans text-4xl sm:text-5xl font-medium text-[#2D151F] tracking-tight">
              2025
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              THE BEGINNING
            </span>
          </div>

          <div className="md:col-span-8">
            <p className="font-sans text-lg sm:text-2xl text-[#2D151F]/80 font-normal leading-relaxed">
              Started with a simple idea: build better digital experiences for businesses that need them.
            </p>
          </div>

        </div>
      </section>

      {/* =========================================================
          SECTION 03 — OUR JOURNEY (Vertical Timeline)
         ========================================================= */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/50">
            OUR JOURNEY
          </span>

          <div className="relative border-l border-[#2D151F]/15 pl-6 sm:pl-10 space-y-12 sm:space-y-16">
            
            {/* Milestone 1 */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#C0714A] border-2 border-[#F4F3DC]" />
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold text-[#C0714A] tracking-wider uppercase">
                  2025
                </span>
                <span className="w-1 h-1 rounded-full bg-[#2D151F]/30" />
                <h3 className="font-sans text-lg sm:text-xl font-medium text-[#2D151F]">
                  Started Webzio
                </h3>
              </div>
              <p className="font-sans text-sm sm:text-base text-[#2D151F]/70 leading-relaxed font-normal max-w-xl">
                Founded with a clean focus on building functional, clear, and purposeful digital software.
              </p>
            </div>

            {/* Milestone 2 */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#2D151F]/40 border-2 border-[#F4F3DC]" />
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold text-[#2D151F]/60 tracking-wider uppercase">
                  FIRST PROJECTS
                </span>
                <span className="w-1 h-1 rounded-full bg-[#2D151F]/30" />
                <h3 className="font-sans text-lg sm:text-xl font-medium text-[#2D151F]">
                  Helping Businesses Grow
                </h3>
              </div>
              <p className="font-sans text-sm sm:text-base text-[#2D151F]/70 leading-relaxed font-normal max-w-xl">
                Started helping companies improve their digital presence and custom operational tools.
              </p>
            </div>

            {/* Milestone 3 */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#2D151F]/40 border-2 border-[#F4F3DC]" />
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold text-[#2D151F]/60 tracking-wider uppercase">
                  BUILDING
                </span>
                <span className="w-1 h-1 rounded-full bg-[#2D151F]/30" />
                <h3 className="font-sans text-lg sm:text-xl font-medium text-[#2D151F]">
                  Expanding Capabilities
                </h3>
              </div>
              <p className="font-sans text-sm sm:text-base text-[#2D151F]/70 leading-relaxed font-normal max-w-xl">
                Expanded from websites into custom software, business platforms, and enterprise solutions.
              </p>
            </div>

            {/* Milestone 4 */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3 h-3 rounded-full bg-[#C0714A] border-2 border-[#F4F3DC]" />
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold text-[#C0714A] tracking-wider uppercase">
                  TODAY
                </span>
                <span className="w-1 h-1 rounded-full bg-[#2D151F]/30" />
                <h3 className="font-sans text-lg sm:text-xl font-medium text-[#2D151F]">
                  Looking Ahead
                </h3>
              </div>
              <p className="font-sans text-sm sm:text-base text-[#2D151F]/70 leading-relaxed font-normal max-w-xl">
                Helping businesses build, improve, and manage their digital world with total confidence.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          SECTION 04 — HOW WE WORK (4 Principles)
         ========================================================= */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/50">
            HOW WE WORK
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-14">
            
            {/* 01 CLARITY */}
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold text-[#C0714A]">01</span>
              <h3 className="font-sans text-xl font-medium text-[#2D151F] tracking-tight">
                CLARITY
              </h3>
              <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal">
                We keep things simple, useful, and easy to understand.
              </p>
            </div>

            {/* 02 QUALITY */}
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold text-[#C0714A]">02</span>
              <h3 className="font-sans text-xl font-medium text-[#2D151F] tracking-tight">
                QUALITY
              </h3>
              <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal">
                We care about the details that people actually experience every day.
              </p>
            </div>

            {/* 03 RELIABILITY */}
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold text-[#C0714A]">03</span>
              <h3 className="font-sans text-xl font-medium text-[#2D151F] tracking-tight">
                RELIABILITY
              </h3>
              <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal">
                We build solutions businesses can depend on every single day.
              </p>
            </div>

            {/* 04 LONG-TERM THINKING */}
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold text-[#C0714A]">04</span>
              <h3 className="font-sans text-xl font-medium text-[#2D151F] tracking-tight">
                LONG-TERM THINKING
              </h3>
              <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal">
                We build for where the business is going, not only where it is today.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          SECTION — LEADERSHIP & FOUNDER
         ========================================================= */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10 bg-[#FAF8F3]">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 shrink-0 rounded-2xl overflow-hidden border-2 border-[#2D151F]/10 shadow-lg">
            <Image
              src="/images/founder/sanoof.jpg"
              alt="Mohammed Sanoof — Founder of Webzio Technology"
              fill
              className="object-cover object-top grayscale contrast-[1.12]"
              sizes="208px"
            />
          </div>
          <div className="flex flex-col gap-4 text-center md:text-left">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              ENTREPRENEUR &bull; FOUNDER &amp; CEO
            </span>
            <h3 className="font-sans text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
              Founded by Mohammed Sanoof
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#2D151F]/75 leading-relaxed font-normal">
              Mohammed Sanoof is an entrepreneur and technology leader from Kerala, India. Combining entrepreneurial vision with a solid software engineering background, he founded Webzio Technology with the conviction that real businesses need strictly typed, durable, high-throughput systems and scalable digital product engineering.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1">
              <Link
                href="/founder"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors"
              >
                <span>Read Full Founder Profile</span>
                <span>→</span>
              </Link>
              <a
                href="https://sanoof.webziotech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#2D151F]/60 hover:text-[#C0714A] transition-colors"
              >
                <span>Personal Portfolio</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 05 — TODAY / CLOSING STATEMENT
         ========================================================= */}
      <section className="relative w-full py-28 sm:py-36 bg-[#FFFFFF] text-[#2D151F] px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10 font-sans">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6 relative z-10">
          
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#C0714A] font-semibold bg-[#C0714A]/10 px-4 py-1.5 rounded-full">
            TODAY
          </span>

          <h2 className="font-sans text-3xl sm:text-5xl font-normal text-[#2D151F] tracking-[-0.03em] leading-[1.1] max-w-xl">
            Still building. <br />
            Still learning. <br />
            <span className="font-medium text-[#C0714A]">Still improving.</span>
          </h2>

          <div className="pt-6">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#FAF8F3] border-2 border-[#2D151F] px-8 py-3.5 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 hover:bg-[#C0714A] hover:border-[#C0714A] shadow-lg active:scale-95"
            >
              <span>GET IN TOUCH</span>
              <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                  <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                  <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                </svg>
              </span>
            </Link>
          </div>

        </div>

        {/* Minimalist Footer Bar */}
        <div className="max-w-6xl mx-auto mt-24 pt-12 border-t border-[#2D151F]/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans text-xs text-[#2D151F]/55">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-[#2D151F] tracking-wider">WEBZIO TECHNOLOGY</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/work" className="hover:text-[#2D151F] transition-colors">Work</Link>
            <Link href="/about" className="text-[#2D151F] font-semibold">About</Link>
            <Link href="/founder" className="hover:text-[#2D151F] transition-colors">Founder</Link>
            <Link href="/services" className="hover:text-[#2D151F] transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-[#2D151F] transition-colors">Contact</Link>
          </nav>
        </div>
      </section>
    </div>
  );
}
