"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GalleryHeroSentence() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] pt-48 sm:pt-64 pb-32 px-margin-mobile md:px-margin-desktop flex flex-col justify-center items-center min-h-[70vh]">
      <div className="max-w-6xl mx-auto text-center">
        {/* Single Oversized Sentence */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display-hero text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#2D151F] leading-[1.02] tracking-tight"
        >
          We design products <br />
          <span className="font-serif italic font-normal text-[#C0714A]">people remember.</span>
        </motion.h1>
      </div>
    </section>
  );
}
