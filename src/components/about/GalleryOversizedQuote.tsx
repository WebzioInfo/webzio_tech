"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GalleryOversizedQuote() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-36 sm:py-48 px-margin-mobile md:px-margin-desktop flex items-center justify-center min-h-[70vh]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl text-center flex flex-col items-center gap-6"
      >
        <blockquote className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2D151F] leading-[1.12] tracking-tight">
          &ldquo;Great products are built by people who care deeply about every single detail.&rdquo;
        </blockquote>

        <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-[0.25em] pt-4">
          — PRINCIPAL DESIGN DIRECTIVE / WEBZIO INTERNATIONAL
        </span>
      </motion.div>
    </section>
  );
}
