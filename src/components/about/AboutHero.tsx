"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import logoImg from "../../../public/webzio-logo.png";

export default function AboutHero() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] pt-28 sm:pt-36 lg:pt-44 pb-20 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Webzio Design System Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Webzio Signature Mono Label Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
            <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10">
              ABOUT WEBZIO INTERNATIONAL
            </span>
          </motion.div>

          {/* Headline using Webzio Satoshi / Syne Display Scale */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display-hero text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#2D151F] leading-[1.04] tracking-tight mb-8"
          >
            Engineering Digital Products <br />
            <span className="font-serif italic font-normal text-[#C0714A]">That Define Categories.</span>
          </motion.h1>

          {/* Webzio Body Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed max-w-2xl mb-10"
          >
            Webzio is a premier digital engineering and product design studio. We partner with ambitious founders, enterprises, and category leaders to build software products with bulletproof architecture and 60FPS fluid motion.
          </motion.p>

          {/* Webzio Signature CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#F4F3DC] border-2 border-[#2D151F] px-7 py-3 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-bold transition-all duration-300 hover:bg-[#8B4D62] hover:border-[#8B4D62] shadow-xl active:scale-95"
            >
              <span>Explore Selected Work</span>
              <span className="w-5 h-5 rounded-full bg-[#F4F3DC] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                  <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                  <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                </svg>
              </span>
            </Link>

            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center gap-2 bg-transparent text-[#2D151F] border-2 border-[#2D151F]/20 px-7 py-3 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-semibold transition-all duration-300 hover:border-[#2D151F] hover:bg-[#2D151F]/5"
            >
              <span>Start A Project</span>
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Webzio Studio Visual Artifact */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] w-full rounded-[28px] overflow-hidden border border-[#2D151F]/15 shadow-2xl bg-[#2D151F] group">
            <Image
              src="/keyboard-studio.png"
              alt="Webzio Engineering Studio"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/90 via-[#2D151F]/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#2D151F]/85 backdrop-blur-xl border border-white/15 text-[#FAF8F3]">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#FAF8F3]/60 block mb-1">
                WEBZIO ENGINE & STUDIO
              </span>
              <p className="font-inter text-xs font-medium text-[#FAF8F3]/90">
                Crafting reactive interfaces and high-concurrency systems.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
