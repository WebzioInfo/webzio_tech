"use client";

import React from "react";
import { motion } from "framer-motion";

export default function StudioPhilosophy() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10">
            OUR STUDIO PHILOSOPHY
          </span>
        </motion.div>

        {/* Large Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display-hero text-3xl sm:text-5xl lg:text-6xl font-black text-[#2D151F] leading-[1.08] tracking-tight max-w-5xl"
        >
          We don&apos;t build software for expediency. <br />
          <span className="font-serif italic font-normal text-[#C0714A]">
            We engineer products that command industry respect.
          </span>
        </motion.h2>

        {/* Narrative & Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#2D151F]/10">
          <p className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal">
            Software is our canvas. Code is our pigment. Most applications suffer from fragmented user interfaces and architectural debt. We reject the medium of the mundane to craft software that scales seamlessly.
          </p>

          <p className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal">
            Whether building complex enterprise resource management platforms, AI orchestrations, or high-throughput consumer web apps, our standard remains absolute: sub-millisecond responsiveness and zero visual compromise.
          </p>
        </div>
      </div>
    </section>
  );
}
