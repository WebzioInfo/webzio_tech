"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FutureVisionCTA() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto rounded-[32px] bg-[#2D151F] text-[#FAF8F3] p-10 sm:p-16 lg:p-20 shadow-2xl flex flex-col items-center text-center relative overflow-hidden group"
      >
        {/* Subtle Ambient Radial Highlight */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C0714A]/20 blur-3xl rounded-full pointer-events-none group-hover:bg-[#C0714A]/30 transition-all duration-700" />

        <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold mb-4 z-10">
          FUTURE VISION
        </span>

        <h2 className="font-display-hero text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#FAF8F3] tracking-tight mb-6 max-w-3xl leading-tight z-10">
          Ready to Build Something Exceptional?
        </h2>

        <p className="font-body-lg text-body-lg text-[#FAF8F3]/80 max-w-xl mb-10 font-normal leading-relaxed z-10">
          Let&apos;s discuss your upcoming product initiative, system architecture, or digital overhaul.
        </p>

        <Link
          href="/#contact"
          className="group/btn inline-flex items-center gap-3.5 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-bold transition-all duration-300 hover:bg-[#C0714A] hover:text-[#FFFFFF] shadow-2xl active:scale-95 z-10"
        >
          <span>Start A Project</span>
          <span className="w-5 h-5 rounded-full bg-[#2D151F] text-[#FAF8F3] flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-[#FFFFFF] group-hover/btn:text-[#2D151F]">
            <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
              <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
              <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
            </svg>
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
