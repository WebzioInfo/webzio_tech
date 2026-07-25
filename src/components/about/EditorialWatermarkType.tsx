"use client";

import React from "react";
import { motion } from "framer-motion";

export default function EditorialWatermarkType() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-32 sm:py-48 px-6 sm:px-12 md:px-16 overflow-hidden border-t border-[#111111]/10">
      {/* Massive Background Typography Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-inter text-[28vw] font-black tracking-tighter text-[#111111]/[0.03] uppercase leading-none whitespace-nowrap">
          SYSTEMS
        </span>
      </div>

      {/* Floating Foreground Editorial Content */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left: Vertical Micro Text */}
        <div className="hidden lg:block lg:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#555555] [writing-mode:vertical-rl] rotate-180">
            [ ARCHITECTURAL DIRECTIVE — SECTION 04 ]
          </p>
        </div>

        {/* Center: Main Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <span className="font-mono text-xs text-[#555555] uppercase tracking-widest">
            02 / PHILOSOPHY OF MODULARITY
          </span>

          <h3 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#111111] leading-tight">
            Decoupled micro-architectures engineered for longevity.
          </h3>

          <p className="font-inter text-sm sm:text-base text-[#555555] leading-relaxed font-normal max-w-2xl">
            We reject monoliths that rust under traffic. Every system we deploy is structured as an interconnected web of lightweight edge workers, vector indexes, and zero-bloat APIs.
          </p>
        </motion.div>

        {/* Right: Side Note Widget */}
        <div className="lg:col-span-3 border-l border-[#111111]/15 pl-6 py-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#111111] block mb-2 font-bold">
            SIDE NOTE [04]
          </span>
          <p className="font-inter text-xs text-[#555555] leading-relaxed">
            Our codebase maintains a strict 0ms layout shift tolerance and sub-50ms edge compute latency globally.
          </p>
        </div>

      </div>
    </section>
  );
}
