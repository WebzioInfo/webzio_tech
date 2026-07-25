"use client";

import React from "react";
import { motion } from "framer-motion";

export default function StudioManifesto() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-28 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8"
      >
        <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10">
          STUDIO MANIFESTO
        </span>

        {/* Large Quote */}
        <blockquote className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D151F] leading-[1.2] tracking-tight">
          &ldquo;Great products are built by people who care deeply about every single detail.&rdquo;
        </blockquote>

        <p className="font-body-lg text-body-lg text-[#2D151F]/80 max-w-2xl font-normal leading-relaxed">
          We intentionally limit our project acceptance rate each quarter to guarantee that every organization partnering with Webzio receives principal-level engineering and undivided executive attention.
        </p>

        <div className="flex items-center gap-3 pt-4">
          <span className="w-8 h-px bg-[#2D151F]/20" />
          <span className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] font-bold">
            WEBZIO INTERNATIONAL © 2026
          </span>
          <span className="w-8 h-px bg-[#2D151F]/20" />
        </div>
      </motion.div>
    </section>
  );
}
