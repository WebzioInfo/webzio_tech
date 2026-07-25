"use client";

import React from "react";
import { motion } from "framer-motion";

export default function EditorialPullQuote() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-36 sm:py-48 px-6 sm:px-12 md:px-16 border-t border-[#111111]/10 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl text-center flex flex-col items-center gap-8 relative"
      >
        {/* Massive Quotation Mark Graphic */}
        <span className="font-serif italic text-[14rem] sm:text-[18rem] leading-none text-[#111111]/10 absolute -top-32 sm:-top-44 pointer-events-none select-none">
          &ldquo;
        </span>

        <span className="font-mono text-xs text-[#555555] uppercase tracking-[0.3em] z-10">
          [ EDITORIAL REFLECTION ]
        </span>

        {/* Pull Quote Typography */}
        <blockquote className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#111111] leading-[1.12] tracking-tight z-10">
          Software should feel like fine industrial design—tactile, silent, and effortlessly enduring.
        </blockquote>

        <p className="font-mono text-xs text-[#555555] uppercase tracking-widest z-10 pt-4">
          — PRINCIPAL DESIGN DIRECTIVE / WEBZIO
        </p>
      </motion.div>
    </section>
  );
}
