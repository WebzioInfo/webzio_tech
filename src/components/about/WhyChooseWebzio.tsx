"use client";

import React from "react";
import { motion } from "framer-motion";

interface Feature {
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  {
    title: "Senior-level Engineering",
    desc: "No junior hand-offs or outsourced fluff. Every line of code and architectural decision is handled by experienced principal engineers.",
  },
  {
    title: "Performance-first Development",
    desc: "Sub-millisecond page loads, optimized bundle sizes, and 60FPS fluid animations built for conversion and search dominance.",
  },
  {
    title: "SEO & GEO Ready",
    desc: "Built-in structured metadata, semantic HTML5, and Generative Engine Optimization (GEO) tailored for modern AI discovery engines.",
  },
  {
    title: "Scalable Architecture",
    desc: "Decoupled frontend and backend microservices engineered to handle sudden viral traffic spikes without infrastructure degradation.",
  },
  {
    title: "Modern UI Systems",
    desc: "Custom-built component libraries and design tokens that guarantee visual consistency and rapid iteration across all digital touchpoints.",
  },
  {
    title: "Long-term Support",
    desc: "We provide dedicated post-launch telemetry monitoring, security patches, and strategic evolution to keep your product ahead.",
  },
];

export default function WhyChooseWebzio() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading & Narrative Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <span className="font-inter text-xs font-semibold tracking-[0.3em] uppercase text-[#F4F3DC]/50 block mb-3">
            COMPETITIVE ADVANTAGE
          </span>
          <h2 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F4F3DC] tracking-tight leading-tight mb-6">
            Why Ambitious Brands Choose Webzio
          </h2>
          <p className="font-inter text-sm text-[#F4F3DC]/70 leading-relaxed font-normal">
            We bridge the gap between creative artistry and hardline software engineering. Here is why industry leaders trust us with their flagship products.
          </p>
        </div>

        {/* Right Column: Premium Feature Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FEATURES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl bg-[#F4F3DC]/[0.03] backdrop-blur-xl border border-[#F4F3DC]/10 hover:border-[#F4F3DC]/30 hover:bg-[#F4F3DC]/[0.06] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#F4F3DC]/10 flex items-center justify-center text-[#F4F3DC] font-mono text-xs font-bold mb-4">
                  0{idx + 1}
                </div>
                <h3 className="font-inter text-lg font-bold text-[#F4F3DC] mb-2">
                  {item.title}
                </h3>
                <p className="font-inter text-xs text-[#F4F3DC]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
