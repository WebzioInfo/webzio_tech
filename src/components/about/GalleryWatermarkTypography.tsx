"use client";

import React from "react";
import { motion } from "framer-motion";

export default function GalleryWatermarkTypography() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-32 sm:py-48 px-margin-mobile md:px-margin-desktop overflow-hidden">
      {/* Huge Words Partially Leaving Viewport */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display-hero text-[30vw] font-black tracking-tighter text-[#2D151F]/[0.03] uppercase leading-none whitespace-nowrap transform -translate-x-[10%]">
          ARCHITECTURE
        </span>
      </div>

      {/* Layered Content Above */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-3">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            [ ARCHITECTURAL DIRECTIVE ]
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-9 flex flex-col gap-4"
        >
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] leading-tight tracking-tight">
            Decoupled edge microservices engineered for 60FPS precision.
          </h2>
          <p className="font-body-lg text-body-lg text-[#2D151F]/70 leading-relaxed font-normal max-w-2xl">
            We eliminate monoliths that rust under traffic. Every system we deploy is structured as an interconnected web of lightweight edge workers, vector indexes, and zero-bloat APIs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
