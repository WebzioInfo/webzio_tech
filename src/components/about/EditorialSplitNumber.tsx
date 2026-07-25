"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function EditorialSplitNumber() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 sm:py-36 px-6 sm:px-12 md:px-16 border-t border-[#111111]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Oversized Number & Sentence */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-between"
        >
          {/* Oversized Number as Design Element */}
          <span className="font-mono text-[22vw] lg:text-[14rem] font-light leading-none text-[#111111]/15 tracking-tighter select-none -ml-2">
            01
          </span>

          {/* Single Sentence */}
          <h2 className="font-inter text-2xl sm:text-3xl lg:text-4xl font-normal leading-snug text-[#111111] max-w-xl -mt-6 sm:-mt-12">
            Precision is not an afterthought; it is our primary structural material.
          </h2>

          <p className="font-mono text-xs text-[#555555] uppercase tracking-widest mt-8">
            [ PRINCIPLE NO. 01 — RIGOR ]
          </p>
        </motion.div>

        {/* Right Column: Architectural Photography & Caption */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-4"
        >
          <div className="relative aspect-[4/3] w-full bg-[#F5F5F5] overflow-hidden border border-[#111111]/10 grayscale hover:grayscale-0 transition-all duration-700">
            <Image
              src="/ernad-showcase.png"
              alt="Architectural Case Study Detail"
              fill
              className="object-cover"
            />
          </div>

          <p className="font-mono text-[10px] uppercase tracking-widest text-[#555555]">
            FIG. 02 — ARCHITECTURAL PRODUCT REDUCTION / ERNAD SYSTEM
          </p>
        </motion.div>

      </div>
    </section>
  );
}
