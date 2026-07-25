"use client";

import React from "react";
import { motion } from "framer-motion";

interface Principle {
  num: string;
  title: string;
  desc: string;
}

const PRINCIPLES: Principle[] = [
  {
    num: "01",
    title: "Zero Ornamental Debt",
    desc: "Every pixel, micro-interaction, and layout boundary serves an empirical function. We eliminate superficial decoration to highlight structural clarity.",
  },
  {
    num: "02",
    title: "Latency as a Design Flaw",
    desc: "Performance is not an afterthought. We engineer sub-50ms edge APIs and 60FPS fluid motion pipelines that make interactions feel instantaneous.",
  },
  {
    num: "03",
    title: "Scalability by Architecture",
    desc: "We build decoupled, strictly typed microservice architectures that handle sudden viral spikes without requiring costly rewrite cycles.",
  },
  {
    num: "04",
    title: "Product Craftsmanship",
    desc: "We treat code and UI as fine industrial design. From sub-pixel alignments to error boundary fallbacks, we care about every single detail.",
  },
];

export default function CreativePrinciples() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10 self-start">
            CREATIVE PRINCIPLES
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] tracking-tight">
            How We Build Products
          </h2>
        </div>

        {/* Webzio Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 sm:p-10 rounded-[24px] bg-[#FFFFFF] border border-[#2D151F]/12 hover:border-[#2D151F]/30 hover:shadow-xl shadow-[#2D151F]/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-label-mono text-xs font-bold text-[#C0714A]">
                    PRINCIPLE {item.num}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#2D151F]/20 group-hover:bg-[#C0714A] transition-colors" />
                </div>

                <h3 className="font-display-hero text-xl sm:text-2xl font-bold text-[#2D151F] mb-3">
                  {item.title}
                </h3>

                <p className="font-body-md text-body-md text-[#2D151F]/80 leading-relaxed">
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
