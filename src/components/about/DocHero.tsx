"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DocHero() {
  return (
    <section className="relative w-full bg-[#F4F3DC] text-[#2D151F] pt-32 sm:pt-40 pb-16 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Small Mono Label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A]" />
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold">
            ABOUT WEBZIO
          </span>
        </motion.div>

        {/* Large Headline (Max 2 lines) */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display-hero text-4xl sm:text-6xl font-black text-[#2D151F] leading-[1.08] tracking-tight"
        >
          Engineering digital products <br />
          <span className="font-serif italic font-normal text-[#C0714A]">with clarity and purpose.</span>
        </motion.h1>

        {/* One Supporting Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal max-w-2xl pt-2"
        >
          We are a premium digital engineering and design studio. We partner with ambitious founders and global enterprises to build high-performance web applications and cloud architectures.
        </motion.p>

        {/* One CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4"
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-6 py-3 rounded-full font-label-mono text-xs tracking-wider uppercase font-bold transition-all duration-300 hover:bg-[#C0714A] active:scale-95 shadow-md"
          >
            <span>Start A Project</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
