"use client";

import React from "react";
import { motion } from "framer-motion";

interface Metric {
  value: string;
  label: string;
  sub: string;
}

const METRICS: Metric[] = [
  { value: "100+", label: "Projects Delivered", sub: "Enterprise & startup deployments" },
  { value: "40+", label: "Happy Clients", sub: "Across global markets" },
  { value: "5+", label: "Years Experience", sub: "Building mission-critical apps" },
  { value: "99%", label: "Client Satisfaction", sub: "Based on retention & referrals" },
];

export default function NumbersSection() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
        {METRICS.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-2 p-6 rounded-2xl bg-[#F4F3DC]/[0.02] border border-[#F4F3DC]/10 hover:border-[#F4F3DC]/25 transition-all duration-300"
          >
            <span className="font-inter text-4xl sm:text-5xl lg:text-6xl font-black text-[#F4F3DC] tracking-tight">
              {metric.value}
            </span>
            <span className="font-inter text-sm font-bold text-[#F4F3DC]/90 uppercase tracking-wide">
              {metric.label}
            </span>
            <span className="font-inter text-xs text-[#F4F3DC]/50 leading-relaxed font-normal">
              {metric.sub}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
