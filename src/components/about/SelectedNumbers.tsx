"use client";

import React from "react";
import { motion } from "framer-motion";

interface Metric {
  val: string;
  label: string;
  desc: string;
}

const METRICS: Metric[] = [
  { val: "100+", label: "DEPLOYMENTS", desc: "Production-ready enterprise systems & SaaS platforms." },
  { val: "40+", label: "BRAND PARTNERS", desc: "Collaborating with visionaries across global markets." },
  { val: "5+", label: "YEARS MASTERY", desc: "Building mission-critical digital infrastructure." },
  { val: "99%", label: "RETENTION SUCCESS", desc: "Long-term engineering partnerships & referrals." },
];

export default function SelectedNumbers() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10 self-start">
            SELECTED NUMBERS
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] tracking-tight">
            Impact in Metrics
          </h2>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-[24px] bg-[#2D151F]/[0.03] border border-[#2D151F]/10 hover:border-[#2D151F]/25 transition-all duration-300 flex flex-col justify-between"
            >
              <span className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2D151F] tracking-tight mb-4">
                {metric.val}
              </span>
              <div>
                <span className="font-label-mono text-xs font-bold text-[#C0714A] uppercase tracking-wider block mb-1">
                  {metric.label}
                </span>
                <p className="font-body-md text-xs text-[#2D151F]/70 leading-relaxed font-normal">
                  {metric.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
