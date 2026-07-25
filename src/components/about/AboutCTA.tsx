"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutCTA() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-20 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden p-10 sm:p-16 lg:p-20 rounded-3xl bg-[#F4F3DC]/[0.03] backdrop-blur-2xl border border-[#F4F3DC]/15 text-center flex flex-col items-center shadow-2xl group"
      >
        {/* Soft Spotlight Glow in background */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#F4F3DC]/10 blur-3xl rounded-full pointer-events-none group-hover:bg-[#F4F3DC]/15 transition-all duration-700" />

        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#F4F3DC]/60 font-semibold mb-4 z-10">
          NEXT STEPS
        </span>

        <h2 className="font-inter text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F4F3DC] tracking-tight mb-6 max-w-3xl leading-tight z-10">
          Let&apos;s Build Something Exceptional.
        </h2>

        <p className="font-inter text-sm sm:text-base text-[#F4F3DC]/75 max-w-xl mb-10 font-normal leading-relaxed z-10">
          Have an upcoming product launch or engineering initiative? Partner with Webzio to bring your vision to life.
        </p>

        <Link
          href="/#contact"
          className="group/btn inline-flex items-center gap-3 bg-[#F4F3DC] text-[#2D151F] px-8 py-4 rounded-full font-inter text-xs uppercase tracking-wider font-bold transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95 shadow-2xl z-10"
        >
          <span>Start Your Project</span>
          <svg
            viewBox="0 0 16 16"
            className="w-4 h-4 fill-current transition-transform duration-300 group-hover/btn:translate-x-1"
          >
            <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
            <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}
