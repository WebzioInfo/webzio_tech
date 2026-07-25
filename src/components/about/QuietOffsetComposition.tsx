"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function QuietOffsetComposition() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start relative">
        
        {/* Left Column Asymmetrical Elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 flex flex-col gap-10"
        >
          {/* Short Bold Statement */}
          <h2 className="font-display-hero text-3xl sm:text-5xl font-extrabold text-[#2D151F] leading-tight tracking-tight">
            Systems before trends.
          </h2>

          <p className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal max-w-lg">
            Software is our canvas. Code is our pigment. We refuse the medium of the mundane to craft interfaces that command respect and systems that redefine structural integrity.
          </p>

          {/* Huge Number using Webzio Syne Typography */}
          <span className="font-headline-lg text-[16vw] md:text-[12rem] font-black leading-none text-[#2D151F]/15 tracking-tighter select-none -ml-2">
            01
          </span>

          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest -mt-6">
            [ DIRECTIVE NO. 01 — STRUCTURAL RIGOR ]
          </span>
        </motion.div>

        {/* Right Column Offset Floating Elements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 flex flex-col gap-10 md:mt-24"
        >
          {/* Portrait Image Asset */}
          <div className="relative aspect-[3/4] w-full max-w-md rounded-[28px] overflow-hidden bg-[#2D151F] shadow-2xl border border-[#2D151F]/10">
            <Image
              src="/ernad-showcase.png"
              alt="Ernad ERP Case Study"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/80 via-transparent to-transparent" />
          </div>

          {/* Large Serif Quote */}
          <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#2D151F] leading-snug max-w-md">
            &ldquo;Precision is not an afterthought; it is our primary structural material.&rdquo;
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}
