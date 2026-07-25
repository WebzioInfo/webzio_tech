"use client";

import React from "react";
import { motion } from "framer-motion";

interface Metric {
  num: string;
  label: string;
  detail: string;
}

const METRICS: Metric[] = [
  { num: "100+", label: "DEPLOYMENTS", detail: "Mission-critical applications delivered to production." },
  { num: "05", label: "YEARS ARCHITECTURE", detail: "Designing category-defining digital products." },
  { num: "99%", label: "RETENTION RATE", detail: "Long-term engineering partnerships." },
];

export default function EditorialGiantStats() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#111111] py-32 sm:py-48 px-6 sm:px-12 md:px-16 border-t border-[#111111]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
        {METRICS.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border-l border-[#111111]/15 pl-6 py-2"
          >
            {/* Giant Number Typography */}
            <span className="font-inter text-6xl sm:text-7xl lg:text-8xl font-light tracking-tighter text-[#111111] mb-6">
              {metric.num}
            </span>

            {/* Micro Caption */}
            <div>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#111111] mb-1">
                {metric.label}
              </p>
              <p className="font-inter text-xs text-[#555555] leading-relaxed">
                {metric.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
