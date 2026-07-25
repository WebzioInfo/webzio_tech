"use client";

import React from "react";
import { motion } from "framer-motion";

export default function EditorialHeroStatement() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] pt-24 sm:pt-36 lg:pt-48 pb-20 sm:pb-32 px-6 sm:px-12 md:px-16 flex flex-col justify-between min-h-[75vh]">
      {/* Top Micro Caption */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between border-b border-[#111111]/10 pb-6 mb-16 sm:mb-24"
      >
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#555555]">
          [ ISSUE 01 — STUDIO STATEMENT ]
        </span>
        <span className="font-mono text-[10px] sm:text-xs text-[#555555]">
          EST. 2021 / WEBZIO INT.
        </span>
      </motion.div>

      {/* Massive Oversized Statement */}
      <div className="max-w-7xl mx-auto w-full my-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-medium tracking-tight text-[#111111] leading-[0.98] max-w-6xl"
        >
          We don&apos;t build websites. <br />
          <span className="text-[#555555] font-serif italic font-normal">
            We build digital experiences people remember.
          </span>
        </motion.h1>
      </div>

      {/* Bottom Architectural Alignment Line */}
      <div className="pt-16 sm:pt-24 flex items-center justify-between font-mono text-[10px] text-[#555555] uppercase tracking-widest border-t border-[#111111]/10 mt-16">
        <span>01 / STATEMENT</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
