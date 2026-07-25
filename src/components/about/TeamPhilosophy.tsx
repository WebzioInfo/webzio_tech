"use client";

import React from "react";
import { motion } from "framer-motion";

export default function TeamPhilosophy() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-28 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8"
      >
        <span className="font-inter text-xs font-semibold tracking-[0.35em] uppercase text-[#F4F3DC]/50">
          TEAM PHILOSOPHY
        </span>

        {/* Large Quote */}
        <blockquote className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F3DC] leading-[1.2] tracking-tight">
          &ldquo;Great products are built by people who care about every detail.&rdquo;
        </blockquote>

        {/* Supporting Narrative */}
        <p className="font-inter text-sm sm:text-base text-[#F4F3DC]/75 leading-relaxed max-w-2xl font-normal">
          We operate as a tight-knit collective of senior architects, product designers, and systems engineers. We intentionally limit our client roster each quarter to guarantee uncompromised focus and technical mastery for every partner we accept.
        </p>

        {/* Minimal Editorial Divider */}
        <div className="flex items-center gap-3 pt-4">
          <span className="w-8 h-px bg-[#F4F3DC]/30" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#F4F3DC]/50">
            THE WEBZIO STANDARD
          </span>
          <span className="w-8 h-px bg-[#F4F3DC]/30" />
        </div>
      </motion.div>
    </section>
  );
}
