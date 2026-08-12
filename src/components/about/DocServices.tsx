"use client";

import React from "react";
import { motion } from "framer-motion";

interface Capability {
  service: string;
  desc: string;
}

const CAPABILITIES: Capability[] = [
  { service: "Product Strategy", desc: "Aligning architectural bounds with target product requirements." },
  { service: "UI Engineering", desc: "Crafting fluid interactions and strictly consistent layout design systems." },
  { service: "Web Platforms", desc: "Building high-performance and statically compiled headless web architectures." },
  { service: "Brand Systems", desc: "Defining clear visual guidelines and clean, timeless brand guidelines." },
  { service: "AI Integration", desc: "Deploying production-ready large language models and cognitive vector searches." },
  { service: "Performance Optimization", desc: "Refactoring high-latency databases and caching APIs down to millisecond speeds." },
];

export default function DocServices() {
  return (
    <section className="relative w-full bg-[#F4F3DC] text-[#2D151F] py-16 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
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
            CAPABILITIES
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl font-extrabold text-[#2D151F] tracking-tight">
            Our Core Competencies
          </h2>
        </motion.div>

        {/* Clean Table Layout (No Cards, No Icons) */}
        <div className="flex flex-col border-t border-[#2D151F]/10">
          {CAPABILITIES.map((item, idx) => (
            <motion.div
              key={item.service}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 border-b border-[#2D151F]/10 items-baseline"
            >
              {/* Left Column: Service */}
              <div className="md:col-span-5">
                <span className="font-display-hero text-lg font-bold text-[#2D151F]">
                  {item.service}
                </span>
              </div>

              {/* Right Column: Description */}
              <div className="md:col-span-7">
                <p className="font-body-md text-body-md text-[#2D151F]/80 leading-relaxed font-normal">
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
