"use client";

import React from "react";
import { motion } from "framer-motion";

const STATEMENTS = [
  "Design before decoration.",
  "Every pixel has purpose.",
  "Speed is a feature.",
  "Systems over trends.",
  "Details create trust.",
  "Less but better.",
];

export default function GalleryVisualManifesto() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-6xl mx-auto flex flex-col gap-16 sm:gap-24">
        {/* Section Pill Label */}
        <div>
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10">
            VISUAL MANIFESTO
          </span>
        </div>

        {/* 6 Sequential Scroll-Revealed Statements */}
        <div className="space-y-12 sm:space-y-16">
          {STATEMENTS.map((statement, idx) => (
            <motion.div
              key={statement}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-baseline gap-6 sm:gap-10 border-b border-[#2D151F]/10 pb-8 sm:pb-12 group"
            >
              <span className="font-label-mono text-xs sm:text-sm font-bold text-[#C0714A]">
                0{idx + 1}
              </span>
              <h2 className="font-display-hero text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] group-hover:translate-x-2 transition-transform duration-300">
                {statement}
              </h2>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
