"use client";

import React from "react";
import { motion } from "framer-motion";

interface Stage {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
}

const STAGES: Stage[] = [
  {
    num: "01",
    title: "Discovery & Audit",
    subtitle: "Deconstruction & Alignment",
    desc: "We audit existing infrastructure, identify user friction points, and define strict business and technical performance benchmarks.",
  },
  {
    num: "02",
    title: "Architectural Blueprint",
    subtitle: "System Mapping & Protocols",
    desc: "We map out system boundaries, database schemas, API protocols, and framework selections engineered for maximum scalability.",
  },
  {
    num: "03",
    title: "UI/UX Interface Systems",
    subtitle: "60FPS Precision Design",
    desc: "We design custom component systems, micro-interactions, and responsive layouts that command immediate industry authority.",
  },
  {
    num: "04",
    title: "Full-Stack Engineering",
    subtitle: "Strictly Typed Construction",
    desc: "We write clean, strictly typed, zero-bloat code with modular architecture and sub-50ms API execution passes.",
  },
  {
    num: "05",
    title: "Telemetry & Deployment",
    subtitle: "Zero-Downtime Release",
    desc: "We execute CI/CD deployments configured with global edge CDNs, automated test suites, and real-time telemetry monitoring.",
  },
  {
    num: "06",
    title: "Growth & Evolution",
    subtitle: "Continuous Optimization",
    desc: "We continuously analyze performance telemetry, user behavior, and load spikes to iterate and scale infrastructure as demand expands.",
  },
];

export default function TheWayWeBuild() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10 self-start">
            THE WAY WE BUILD
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] tracking-tight">
            Our 6-Stage Engineering Process
          </h2>
        </div>

        {/* Stages Timeline List */}
        <div className="space-y-6">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 rounded-[24px] bg-[#FFFFFF] border border-[#2D151F]/10 hover:border-[#2D151F]/30 hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-3 flex items-center gap-4">
                <span className="font-label-mono text-sm font-bold text-[#C0714A]">
                  STAGE {stage.num}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D151F]/20 group-hover:bg-[#C0714A] transition-colors" />
                <span className="font-label-mono text-xs text-[#2D151F]/50 uppercase tracking-wider">
                  {stage.subtitle}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display-hero text-2xl font-bold text-[#2D151F]">
                  {stage.title}
                </h3>
              </div>

              <div className="lg:col-span-5">
                <p className="font-body-md text-body-md text-[#2D151F]/80 leading-relaxed font-normal">
                  {stage.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
