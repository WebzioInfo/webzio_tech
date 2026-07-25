"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function EditorialMoodboardCollage() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 sm:py-36 px-6 sm:px-12 md:px-16 border-t border-[#111111]/10 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111111]/10 pb-6">
        <div>
          <span className="font-mono text-xs text-[#555555] uppercase tracking-widest block mb-1">
            03 / DESIGNER&apos;S MOODBOARD
          </span>
          <h2 className="font-inter text-2xl sm:text-4xl font-normal text-[#111111]">
            Artifacts of the Process
          </h2>
        </div>
        <p className="font-mono text-[10px] text-[#555555] uppercase tracking-widest">
          STUDIO PINBOARD [ REF. 2026 ]
        </p>
      </div>

      {/* Asymmetrical Moodboard Grid (Pinned like a physical studio wall) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 relative">
        
        {/* Item 1: Large Desaturated UI Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 relative bg-[#F5F5F5] border border-[#111111]/10 p-3 shadow-sm hover:rotate-0 transition-transform duration-500"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden grayscale">
            <Image
              src="/billaura-accounting.png"
              alt="BillAura UI Wireframe Fragment"
              fill
              className="object-cover object-top"
            />
          </div>
          <p className="font-mono text-[9px] text-[#555555] uppercase tracking-widest mt-2.5">
            [ PIN 01 ] — BILLAURA FINANCIAL SYSTEM ARCHITECTURE
          </p>
        </motion.div>

        {/* Item 2: Code Snippet Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 bg-[#111111] text-[#FFFFFF] p-6 font-mono text-xs flex flex-col justify-between shadow-md border border-[#111111]/20 hover:rotate-0 transition-transform duration-500"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <span className="text-[10px] text-white/40 uppercase tracking-widest">kernel.config.ts</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <pre className="text-[11px] text-white/80 leading-relaxed overflow-x-auto">
            {`export const SystemKernel = {
  renderMode: "60fps_direct",
  typeSafety: "strict",
  latencyTolerance: 0,
  theme: "monochrome_pure"
};`}
          </pre>
          <p className="text-[9px] text-white/40 uppercase tracking-widest mt-6">
            [ PIN 02 ] — STRICT TYPE MATRIX
          </p>
        </motion.div>

        {/* Item 3: Paper Texture / Sketchbook Fragment */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-4 bg-[#FAFAFA] border border-[#111111]/15 p-6 flex flex-col justify-between hover:rotate-0 transition-transform duration-500"
        >
          <span className="font-serif italic text-2xl text-[#111111] leading-tight">
            &ldquo;Form follows performance.&rdquo;
          </span>
          <div className="pt-8 border-t border-[#111111]/10 mt-6">
            <p className="font-mono text-[9px] text-[#555555] uppercase tracking-widest">
              [ PIN 03 ] — STUDIO SKETCHBOOK REACTION
            </p>
          </div>
        </motion.div>

        {/* Item 4: Desaturated ERP Wireframe Screen */}
        <motion.div
          initial={{ opacity: 0, y: 25, rotate: 1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-8 relative bg-[#F5F5F5] border border-[#111111]/10 p-3 shadow-sm hover:rotate-0 transition-transform duration-500"
        >
          <div className="relative aspect-[21/9] w-full overflow-hidden grayscale">
            <Image
              src="/aquora-erp.png"
              alt="Aquora ERP Interface Blueprint"
              fill
              className="object-cover object-top"
            />
          </div>
          <p className="font-mono text-[9px] text-[#555555] uppercase tracking-widest mt-2.5">
            [ PIN 04 ] — AQUORA BEVERAGE MANUFACTURING TELEMETRY BOARD
          </p>
        </motion.div>

      </div>
    </section>
  );
}
