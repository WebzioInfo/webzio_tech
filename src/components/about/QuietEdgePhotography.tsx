"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function QuietEdgePhotography() {
  return (
    <section className="relative w-full bg-[#FFFFFF] py-8 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[96vw] h-[75vh] sm:h-[85vh] mx-auto rounded-[28px] overflow-hidden bg-[#2D151F] shadow-2xl border border-[#2D151F]/10 group"
      >
        <Image
          src="/keyboard-studio.png"
          alt="Webzio Studio Sanctuary"
          fill
          priority
          className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/80 via-[#2D151F]/10 to-transparent" />

        {/* Webzio Label Mono Caption in Corner */}
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 bg-[#2D151F]/85 backdrop-blur-md px-4 py-2 rounded-full border border-white/15">
          <p className="font-label-mono text-[10px] uppercase tracking-widest text-[#FAF8F3]/80">
            [ FIG. 01 — ARCHITECTURAL STUDIO SANCTUARY ]
          </p>
        </div>
      </motion.div>
    </section>
  );
}
