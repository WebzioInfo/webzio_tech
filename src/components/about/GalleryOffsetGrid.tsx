"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function GalleryOffsetGrid() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start relative">
        
        {/* Left Column Floating Elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 flex flex-col gap-10"
        >
          {/* Small Paragraph */}
          <p className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal max-w-lg">
            Webzio operates as a tight-knit collective of senior architects, product designers, and systems engineers. We partner with visionaries to craft software products with bulletproof architecture.
          </p>

          {/* Huge Number */}
          <span className="font-headline-lg text-[16vw] md:text-[12rem] font-black leading-none text-[#2D151F]/15 tracking-tighter select-none -ml-2">
            01
          </span>

          {/* Tiny Caption */}
          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest -mt-6">
            [ ARCHITECTURAL RIGOR — NO. 01 ]
          </span>
        </motion.div>

        {/* Right Column Floating Offset Elements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 flex flex-col gap-10 md:mt-24"
        >
          {/* Portrait Image */}
          <div className="relative aspect-[3/4] w-full max-w-md rounded-[24px] overflow-hidden bg-[#2D151F] shadow-2xl border border-[#2D151F]/10">
            <Image
              src="/ernad-showcase.png"
              alt="Ernad Case Study Composition"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/80 via-transparent to-transparent" />
          </div>

          {/* Large Quote */}
          <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#2D151F] leading-snug max-w-md">
            &ldquo;Precision is not an afterthought; it is our primary structural material.&rdquo;
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}
