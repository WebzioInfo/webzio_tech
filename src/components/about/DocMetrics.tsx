"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  val: string;
  label: string;
}

const STATS: StatItem[] = [
  { val: "100+", label: "Projects" },
  { val: "40+", label: "Clients" },
  { val: "5+", label: "Years" },
  { val: "99%", label: "Satisfaction" },
];

export default function DocMetrics() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-16 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            TRACK RECORD
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl font-extrabold text-[#2D151F] tracking-tight">
            Selected Performance Numbers
          </h2>
        </motion.div>

        {/* Minimal Statistics Grid (No Cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-1"
            >
              {/* Large Number */}
              <span className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2D151F] tracking-tight">
                {stat.val}
              </span>
              {/* Tiny Label */}
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#2D151F]/60">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
