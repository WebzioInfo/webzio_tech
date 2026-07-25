"use client";

import React from "react";
import { motion } from "framer-motion";

interface ValueItem {
  num: string;
  title: string;
  desc: string;
  svgPath: string;
}

const VALUES: ValueItem[] = [
  {
    num: "01",
    title: "Craftsmanship",
    desc: "We treat code and design as fine architecture, paying meticulous attention to every micro-interaction and sub-pixel alignment.",
    svgPath: "M12 4.5v15m0-15l-6 6m6-6l6 6", // minimal arrow/ruler lines
  },
  {
    num: "02",
    title: "Innovation",
    desc: "We leverage edge computing, AI automation, and reactive systems to give our clients an unfair competitive advantage.",
    svgPath: "M13 10V3L4 14h7v7l9-11h-7z", // minimal stroke lightning
  },
  {
    num: "03",
    title: "Transparency",
    desc: "No black boxes or hidden complexities. We maintain complete clarity in technical architecture, progress, and roadmap decisions.",
    svgPath: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  },
  {
    num: "04",
    title: "Partnership",
    desc: "We do not operate as order-takers. We embed deeply into your organization as strategic technical co-founders.",
    svgPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    num: "05",
    title: "Performance",
    desc: "Speed is a core feature. We optimize for millisecond load times, zero layout shifts, and 60FPS fluid motion.",
    svgPath: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    num: "06",
    title: "Long-term Thinking",
    desc: "We engineer resilient, decoupled architectures designed to endure shifts in market demands without rewrite cycles.",
    svgPath: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
];

export default function CoreValues() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      {/* Section Header */}
      <div className="mb-16">
        <span className="font-inter text-xs font-semibold tracking-[0.3em] uppercase text-[#F4F3DC]/50 block mb-3">
          STANDARDS & PRINCIPLES
        </span>
        <h2 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F4F3DC] tracking-tight">
          Our Core Values
        </h2>
      </div>

      {/* 6 Premium Glass Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VALUES.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative p-8 rounded-2xl bg-[#F4F3DC]/[0.03] backdrop-blur-xl border border-[#F4F3DC]/10 hover:border-[#F4F3DC]/30 hover:bg-[#F4F3DC]/[0.06] transition-all duration-400 flex flex-col justify-between"
          >
            <div>
              {/* Header Number & Minimal Line Icon */}
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs font-bold text-[#F4F3DC]/40 group-hover:text-[#F4F3DC]/80 transition-colors">
                  {item.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F4F3DC]/5 border border-[#F4F3DC]/10 flex items-center justify-center text-[#F4F3DC]/70 group-hover:text-[#F4F3DC] group-hover:scale-110 transition-all duration-300">
                  <svg className="w-5 h-5 fill-none stroke-current stroke-1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.svgPath} />
                  </svg>
                </div>
              </div>

              {/* Title & Narrative */}
              <h3 className="font-inter text-xl font-bold text-[#F4F3DC] mb-3">
                {item.title}
              </h3>
              <p className="font-inter text-xs sm:text-sm text-[#F4F3DC]/70 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            {/* Micro Hover Line Accent */}
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#F4F3DC]/20 to-transparent mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
