"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CompanyStory() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: High-End Photographic Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative group"
        >
          <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#F4F3DC]/15 shadow-2xl bg-[#2D151F]">
            <Image
              src="/keyboard-studio.png"
              alt="Webzio Engineering Studio"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F] via-[#2D151F]/20 to-transparent opacity-90" />
            
            {/* Subtle Overlay Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#2D151F]/80 backdrop-blur-md border border-[#F4F3DC]/15">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F4F3DC]/60 block mb-1">
                OUR SANCTUARY
              </span>
              <p className="font-inter text-xs text-[#F4F3DC] font-medium">
                Where technical rigor meets aesthetic obsession.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Story & Principles */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col justify-center gap-8"
        >
          <div>
            <span className="font-inter text-xs font-semibold tracking-[0.3em] uppercase text-[#F4F3DC]/50 block mb-2">
              OUR STORY & PHILOSOPHY
            </span>
            <h2 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F4F3DC] tracking-tight leading-tight">
              Engineered with Purpose. <br /> Designed without Compromise.
            </h2>
          </div>

          <div className="space-y-6 text-[#F4F3DC]/80 font-inter text-sm sm:text-base leading-relaxed">
            <p>
              <strong className="text-[#F4F3DC] font-semibold">Who We Are:</strong> Webzio is an elite digital engineering and product design studio. We partner with visionaries to craft software products that define categories.
            </p>

            <p>
              <strong className="text-[#F4F3DC] font-semibold">Why We Exist:</strong> Most software is built for expediency, resulting in fragmented user experiences and technical debt. We exist to restore craftsmanship, performance, and longevity to modern software engineering.
            </p>

            {/* Mission & Vision Callout Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-xl bg-[#F4F3DC]/5 border border-[#F4F3DC]/10">
                <span className="font-mono text-[10px] text-[#F4F3DC]/40 uppercase tracking-widest block mb-2">
                  OUR MISSION
                </span>
                <p className="font-inter text-xs text-[#F4F3DC]/90 leading-relaxed font-medium">
                  To empower ambitious organizations with bulletproof architecture, intuitive interfaces, and measurable digital leverage.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F4F3DC]/5 border border-[#F4F3DC]/10">
                <span className="font-mono text-[10px] text-[#F4F3DC]/40 uppercase tracking-widest block mb-2">
                  OUR VISION
                </span>
                <p className="font-inter text-xs text-[#F4F3DC]/90 leading-relaxed font-medium">
                  To set the standard for modern software development—where every pixel is intentional and every line of code scales effortlessly.
                </p>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
