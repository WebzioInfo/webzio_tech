"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BehindTheProcess() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10 self-start">
            BEHIND THE PROCESS
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] tracking-tight">
            Real-World Architectural Deliverables
          </h2>
        </div>

        {/* Visual Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Item 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-[28px] overflow-hidden border border-[#2D151F]/15 bg-[#2D151F] shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/ernad-showcase.png"
                alt="Kenby ERP Manufacturing Platform"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/90 via-[#2D151F]/20 to-transparent" />
            </div>

            <div className="p-6 text-[#FAF8F3]">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#C0714A] font-bold block mb-1">
                MANUFACTURING ERP ARCHITECTURE
              </span>
              <h3 className="font-display-hero text-xl font-bold">
                Kenby ERP for Ernad Beverages
              </h3>
            </div>
          </motion.div>

          {/* Item 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-[28px] overflow-hidden border border-[#2D151F]/15 bg-[#2D151F] shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/billaura-accounting.png"
                alt="BillAura Accounting Platform"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/90 via-[#2D151F]/20 to-transparent" />
            </div>

            <div className="p-6 text-[#FAF8F3]">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#C0714A] font-bold block mb-1">
                FINANCIAL TELEMETRY PLATFORM
              </span>
              <h3 className="font-display-hero text-xl font-bold">
                BillAura Accounting Suite
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
