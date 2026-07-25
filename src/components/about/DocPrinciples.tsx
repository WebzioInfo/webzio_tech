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
    title: "Performance First",
    desc: "Every interaction must have a measurable purpose and execute with sub-millisecond precision.",
  },
  {
    num: "02",
    title: "Design with Intention",
    desc: "We avoid superficial ornaments. Layout boundaries and spacing must be driven by strict visual logic.",
  },
  {
    num: "03",
    title: "Build for the Future",
    desc: "We prioritize decoupled architectures and strict type definitions to prevent technical debt.",
  },
  {
    num: "04",
    title: "Uncompromising Detail",
    desc: "From responsive fluid scaling to custom spring transition values, every parameter is audited.",
  },
];

export default function DocPrinciples() {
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
            PRINCIPLES
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl font-extrabold text-[#2D151F] tracking-tight">
            Our Architectural Directives
          </h2>
        </motion.div>

        {/* Vertical List (No Cards) */}
        <div className="flex flex-col">
          {PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline border-b border-[#2D151F]/10 py-6"
            >
              {/* Number */}
              <span className="sm:col-span-2 font-label-mono text-xs font-bold text-[#C0714A]">
                {principle.num}
              </span>

              {/* Title & Description */}
              <div className="sm:col-span-10 flex flex-col gap-1">
                <h3 className="font-display-hero text-xl font-bold text-[#2D151F]">
                  {principle.title}
                </h3>
                <p className="font-body-md text-body-md text-[#2D151F]/80 leading-relaxed font-normal">
                  {principle.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
