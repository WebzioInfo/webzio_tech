"use client";

import React from "react";
import { motion } from "framer-motion";

interface Step {
  num: string;
  title: string;
  subtitle: string;
  description: string;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Discover",
    subtitle: "Deconstruction & Alignment",
    description: "We audit existing infrastructure, dissect user bottlenecks, and define precise commercial and technical objectives.",
  },
  {
    num: "02",
    title: "Strategy",
    subtitle: "Architectural Blueprint",
    description: "We map out system dependencies, data structures, UI flows, and technology stack selections for optimal scalability.",
  },
  {
    num: "03",
    title: "Design",
    subtitle: "High-Fidelity Interface Systems",
    description: "We craft custom design systems, micro-interactions, and responsive layouts that command industry authority.",
  },
  {
    num: "04",
    title: "Development",
    subtitle: "Precision Engineering",
    description: "We write clean, strictly typed, zero-bloat code with modular architecture and thorough test coverage.",
  },
  {
    num: "05",
    title: "Launch",
    subtitle: "Staging & Deployment",
    description: "We execute zero-downtime CI/CD deployments with global edge CDN configuration, SEO optimization, and analytics.",
  },
  {
    num: "06",
    title: "Growth",
    subtitle: "Continuous Optimization",
    description: "We monitor telemetry, performance metrics, and user behavior to iterate and scale infrastructure as demand grows.",
  },
];

export default function OurProcess() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      {/* Section Header */}
      <div className="mb-20">
        <span className="font-inter text-xs font-semibold tracking-[0.3em] uppercase text-[#F4F3DC]/50 block mb-3">
          METHODOLOGY
        </span>
        <h2 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F4F3DC] tracking-tight">
          Our 6-Stage Process
        </h2>
      </div>

      {/* Elegant Vertical Timeline */}
      <div className="relative border-l border-[#F4F3DC]/15 ml-4 sm:ml-8 pl-8 sm:pl-12 space-y-12 sm:space-y-16">
        {STEPS.map((step, idx) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            {/* Timeline Node Marker */}
            <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-[#2D151F] border-2 border-[#F4F3DC]/40 group-hover:border-[#F4F3DC] group-hover:scale-125 transition-all duration-300 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F4F3DC] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F3DC]/[0.02] border border-[#F4F3DC]/10 group-hover:border-[#F4F3DC]/25 group-hover:bg-[#F4F3DC]/[0.05] transition-all duration-300 max-w-3xl">
              <div className="flex items-center gap-4 mb-2">
                <span className="font-mono text-xs font-bold text-[#F4F3DC]/40 group-hover:text-[#F4F3DC]/90 transition-colors">
                  STAGE {step.num}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#F4F3DC]/30" />
                <span className="font-inter text-xs text-[#F4F3DC]/60 uppercase tracking-wider font-semibold">
                  {step.subtitle}
                </span>
              </div>

              <h3 className="font-inter text-2xl font-bold text-[#F4F3DC] mb-3">
                {step.title}
              </h3>

              <p className="font-inter text-xs sm:text-sm text-[#F4F3DC]/75 leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
