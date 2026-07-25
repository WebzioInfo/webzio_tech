"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GalleryScatterStats() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-32 sm:py-48 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-24 relative">
        
        {/* Stat 1: Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="self-start flex flex-col gap-2"
        >
          <span className="font-headline-lg text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none text-[#2D151F] tracking-tighter">
            100+
          </span>
          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest pl-2">
            PROJECTS DELIVERED TO PRODUCTION
          </span>
        </motion.div>

        {/* Stat 2: Right Offset */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="self-end md:mr-24 flex flex-col gap-2 text-right"
        >
          <span className="font-headline-lg text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none text-[#2D151F] tracking-tighter">
            05+
          </span>
          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest pr-2">
            YEARS SYSTEM ARCHITECTURE MASTERY
          </span>
        </motion.div>

        {/* Stat 3: Center Left Offset */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="self-center md:-ml-32 flex flex-col gap-2"
        >
          <span className="font-headline-lg text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none text-[#2D151F] tracking-tighter">
            40+
          </span>
          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest pl-2">
            GLOBAL BRAND PARTNERS
          </span>
        </motion.div>

        {/* Stat 4: Bottom Right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="self-end flex flex-col gap-2 text-right"
        >
          <span className="font-headline-lg text-6xl sm:text-8xl lg:text-[9rem] font-black leading-none text-[#2D151F] tracking-tighter">
            99%
          </span>
          <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest pr-2">
            RETENTION & TELEMETRY SATISFACTION
          </span>
        </motion.div>

      </div>
    </section>
  );
}
