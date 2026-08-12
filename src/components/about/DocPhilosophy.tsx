"use client";

import React from "react";
import { motion } from "framer-motion";

export default function DocPhilosophy() {
  return (
    <section className="relative w-full bg-[#F4F3DC] text-[#2D151F] py-16 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        
        {/* Large Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            PHILOSOPHY
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl font-extrabold text-[#2D151F] tracking-tight">
            Our Core Perspective
          </h2>
        </motion.div>

        {/* Two-Column Editorial Layout (No Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left: Short Introduction */}
          <div className="md:col-span-4">
            <p className="font-body-lg text-body-lg text-[#2D151F] font-bold leading-snug">
              We view software engineering as a craft of structural integrity.
            </p>
          </div>

          {/* Right: Three Concise Paragraphs */}
          <div className="md:col-span-8 flex flex-col gap-6 text-[#2D151F]/80">
            <p className="font-body-md text-body-md leading-relaxed font-normal">
              Most digital applications suffer from fragmented user interfaces and architectural debt. We reject the medium of the mundane to craft software that scales seamlessly.
            </p>
            <p className="font-body-md text-body-md leading-relaxed font-normal">
              Whether building custom enterprise software or scalable consumer portals, our standard remains absolute: sub-millisecond responsiveness and zero visual compromise.
            </p>
            <p className="font-body-md text-body-md leading-relaxed font-normal">
              By limiting our concurrent client projects, we guarantee that every partnership receives principal-level engineering and undivided execution focus.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
