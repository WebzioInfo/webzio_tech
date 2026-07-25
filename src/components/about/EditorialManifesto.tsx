"use client";

import React from "react";
import { motion } from "framer-motion";

interface Principle {
  num: string;
  title: string;
  statement: string;
}

const PRINCIPLES: Principle[] = [
  {
    num: "01",
    title: "Zero Latency Tolerance",
    statement: "Speed is not an optimization pass. It is the fundamental interface attribute.",
  },
  {
    num: "02",
    title: "Design as Applied Mathematics",
    statement: "Every spacing value, grid column, and font weight derives from a unified spatial system.",
  },
  {
    num: "03",
    title: "Zero Ornamental Debt",
    statement: "We eliminate non-functional decoration to highlight raw technical architecture.",
  },
  {
    num: "04",
    title: "Code Built to Outlast Trends",
    statement: "We write clean, strictly typed, decoupled software that endures framework shifts.",
  },
];

export default function EditorialManifesto() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-24 sm:py-36 px-6 sm:px-12 md:px-16 border-t border-[#111111]/10">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-20">
        <span className="font-mono text-xs text-[#555555] uppercase tracking-[0.3em] block mb-2">
          [ SECTION 07 — VISUAL MANIFESTO ]
        </span>
        <h2 className="font-inter text-3xl sm:text-5xl font-medium tracking-tight text-[#111111]">
          Non-Negotiable Engineering Directives
        </h2>
      </div>

      {/* Line-by-Line Staggered Manifesto Statements */}
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {PRINCIPLES.map((item, idx) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline border-b border-[#111111]/10 pb-12 sm:pb-16 group"
          >
            <div className="lg:col-span-2 font-mono text-sm font-bold text-[#555555] group-hover:text-[#111111] transition-colors">
              DIRECTIVE {item.num}
            </div>

            <div className="lg:col-span-4 font-inter text-xl sm:text-2xl font-bold text-[#111111]">
              {item.title}
            </div>

            <div className="lg:col-span-6 font-inter text-base sm:text-xl font-normal text-[#555555] group-hover:text-[#111111] transition-colors leading-relaxed">
              {item.statement}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
