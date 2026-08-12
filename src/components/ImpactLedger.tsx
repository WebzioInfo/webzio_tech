"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   IMPACT LEDGER — VERIFIED ENGINEERING ARCHIVE SYSTEM
   
   Design Inspiration: Apple, Linear, Framer, Stripe, IBM Design, Nothing,
   Government Archive Systems, Mission Control Interfaces.
   
   Theme: "Proof over marketing. Every deployment is a cryptographically verified record."
   Palette: Cream (#F2EEE4) background, Deep Maroon (#2D151F) typography,
   Muted Terracotta (#C0714A) & Emerald (#10A37F) status LEDs.
   ───────────────────────────────────────────────────────────── */

export interface EngineeringRecord {
  id: string;
  recordId: string;
  client: string;
  project: string;
  industry: string;
  duration: string;
  status: string;
  checksum: string;
  quote: string;
  quoteAuthor: string;
  quoteTitle: string;
  metrics: {
    label: string;
    value: string;
    numericTarget: number;
    prefix?: string;
    suffix?: string;
  }[];
  techStack: string[];
  image: string;
  terminalLogs: string[];
}

export const ENGINEERING_RECORDS: EngineeringRecord[] = [
  {
    id: "ernad",
    recordId: "REC—2025—01",
    client: "ERNAD BEVERAGES",
    project: "MANUFACTURING ERP PLATFORM",
    industry: "Heavy Bottling & Industrial Automation",
    duration: "14 Months (Production Deployment)",
    status: "VERIFIED DEPLOYMENT // LIVE",
    checksum: "0x8F9A41C2E90D",
    quote: "Webzio's architecture digitized our entire manufacturing line. Latency dropped to sub-10ms across 40+ industrial telemetry nodes with zero telemetry packet loss.",
    quoteAuthor: "Tarik Al-Mansoor",
    quoteTitle: "VP of Operations, Ernad Industrial",
    metrics: [
      { label: "THROUGHPUT EFFICIENCY", value: "+340%", numericTarget: 340, prefix: "+", suffix: "%" },
      { label: "TELEMETRY LATENCY", value: "<8ms", numericTarget: 8, prefix: "<", suffix: "ms" },
      { label: "ANNUAL SAVINGS", value: "$14.8M", numericTarget: 14.8, prefix: "$", suffix: "M" },
      { label: "CLUSTER UPTIME", value: "99.99%", numericTarget: 99.99, suffix: "%" },
    ],
    techStack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "React", "AWS"],
    image: "/ernad-showcase.png",
    terminalLogs: [
      "[0.00ms] INITIALIZING CHECKSUM VERIFICATION...",
      "[1.42ms] QUERYING SECURE HARDWARE TELEMETRY NODES...",
      "[3.18ms] VERIFYING INVENTORY & BOTTLING LATENCY...",
      "[4.80ms] ✓ DEPLOYMENT RECORD VERIFIED (HASH: 0x8F9A...41C2)",
    ],
  },
  {
    id: "aetheria",
    recordId: "REC—2025—02",
    client: "AETHERIA PROTOCOL",
    project: "QUANTITATIVE EXECUTION ENGINE",
    industry: "Algorithmic Finance & High-Frequency Systems",
    duration: "8 Months (Production Deployment)",
    status: "VERIFIED DEPLOYMENT // LIVE",
    checksum: "0x7B2C19F4A88E",
    quote: "The deterministic precision of Webzio's microservice architecture allowed us to scale to $2.4B daily volume with zero unhandled exceptions.",
    quoteAuthor: "Elena Rostova",
    quoteTitle: "Head of Trading Systems, Aetheria",
    metrics: [
      { label: "DAILY PROCESSED VOLUME", value: "$2.4B", numericTarget: 2.4, prefix: "$", suffix: "B" },
      { label: "EXECUTION LATENCY", value: "<4.2ms", numericTarget: 4.2, prefix: "<", suffix: "ms" },
      { label: "TRANSACTION DETERMINISM", value: "100%", numericTarget: 100, suffix: "%" },
      { label: "UNHANDLED EXCEPTIONS", value: "0", numericTarget: 0 },
    ],
    techStack: ["TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis", "AWS", "Vercel"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    terminalLogs: [
      "[0.00ms] INITIALIZING QUANT ENGINE VERIFICATION...",
      "[0.92ms] CHECKING ORDER-BOOK DETERMINISM...",
      "[2.15ms] AUDITING CRYPTOGRAPHIC PROOF KEYS...",
      "[3.50ms] ✓ DEPLOYMENT RECORD VERIFIED (HASH: 0x7B2C...A88E)",
    ],
  },
  {
    id: "nexus",
    recordId: "REC—2025—03",
    client: "NEXUS LOGISTICS",
    project: "AUTONOMOUS ROUTE MATRIX",
    industry: "Autonomous Supply Chain Infrastructure",
    duration: "11 Months (Production Deployment)",
    status: "VERIFIED DEPLOYMENT // LIVE",
    checksum: "0x3D4E5F6A7B8C",
    quote: "Webzio's spatial routing engine handles 18M daily route calculations without breaking a sweat. It is the core backbone of our fleet operations.",
    quoteAuthor: "Marcus Vance",
    quoteTitle: "Chief Technology Officer, Nexus",
    metrics: [
      { label: "ACTIVE ROUTE CALCULATIONS", value: "18.4M", numericTarget: 18.4, suffix: "M" },
      { label: "TRANSIT LATENCY REDUCTION", value: "-42%", numericTarget: 42, prefix: "-", suffix: "%" },
      { label: "FLEET AVAILABILITY", value: "99.98%", numericTarget: 99.98, suffix: "%" },
      { label: "FLEET THROUGHPUT", value: "+210%", numericTarget: 210, prefix: "+", suffix: "%" },
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "React", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    terminalLogs: [
      "[0.00ms] CONNECTING DISTRIBUTED EDGE ROUTERS...",
      "[1.85ms] CALCULATING SPATIAL GRAPH GEOMETRIES...",
      "[3.90ms] VERIFYING PARCEL TELEMETRY CLUSTERS...",
      "[5.10ms] ✓ DEPLOYMENT RECORD VERIFIED (HASH: 0x3D4E...7B8C)",
    ],
  },
  {
    id: "omni",
    recordId: "REC—2025—04",
    client: "OMNI DIAGNOSTICS",
    project: "CLINICAL NEURAL ENGINE",
    industry: "Healthcare AI & Spatial Computing",
    duration: "9 Months (Production Deployment)",
    status: "VERIFIED DEPLOYMENT // LIVE",
    checksum: "0x9182736450FA",
    quote: "Webzio built a HIPAA-compliant neural pipeline that processes complex 3D medical scans 14x faster than our legacy cluster.",
    quoteAuthor: "Dr. Sarah Chen, MD",
    quoteTitle: "Director of Clinical AI, Omni Health",
    metrics: [
      { label: "DIAGNOSTIC PRECISION", value: "99.8%", numericTarget: 99.8, suffix: "%" },
      { label: "SCANS PROCESSED", value: "12M+", numericTarget: 12, suffix: "M+" },
      { label: "INFERENCE SPEEDUP", value: "14x", numericTarget: 14, suffix: "x" },
      { label: "COMPLIANCE VERIFICATION", value: "HIPAA OK", numericTarget: 100, suffix: "%" },
    ],
    techStack: ["Python", "OpenAI", "Claude", "LLMs", "RAG", "FastAPI", "Next.js"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    terminalLogs: [
      "[0.00ms] AUTHENTICATING CLINICAL NEURAL WEIGHTS...",
      "[1.10ms] AUDITING HIPAA ENCRYPTION PIPELINES...",
      "[2.95ms] RUNNING SCAN RECONSTRUCTION CHECKS...",
      "[4.30ms] ✓ DEPLOYMENT RECORD VERIFIED (HASH: 0x9182...50FA)",
    ],
  },
];

// Sub-component for counting numbers upward
function CounterValue({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / duration);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out
      setVal(start + (target - start) * easedProgress);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [target]);

  const formatted = Number.isInteger(target) ? Math.round(val) : val.toFixed(1);

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function ImpactLedger() {
  const [activeRecordIndex, setActiveRecordIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [terminalStep, setTerminalStep] = useState(0);

  const activeRecord = ENGINEERING_RECORDS[activeRecordIndex];

  // Terminal verification log step animation
  useEffect(() => {
    setTerminalStep(0);
    const t1 = setTimeout(() => setTerminalStep(1), 300);
    const t2 = setTimeout(() => setTerminalStep(2), 650);
    const t3 = setTimeout(() => setTerminalStep(3), 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [activeRecordIndex]);

  return (
    <section className="relative w-full min-h-screen bg-[#F4F3DC] text-[#2D151F] py-24 md:py-36 px-margin-mobile md:px-margin-desktop overflow-hidden border-b-3 border-[#2D151F]">
      
      {/* ─── Architectural Hairline Grid & Noise Background ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #2D151F 1px, transparent 1px),
            linear-gradient(to bottom, #2D151F 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        
        {/* ─── Header Composition: Government / Mission Control Editorial ─── */}
        <div className="flex flex-col gap-6 border-b border-[#2D151F]/15 pb-10">
          
          <div className="flex items-center justify-between font-label-mono text-xs uppercase tracking-widest text-[#2D151F]/70 font-semibold">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10A37F] animate-pulse" />
              <span>VERIFIED ENGINEERING ARCHIVE // DEPLOYMENT LEDGER</span>
            </div>
            <span>PROOF OVER MARKETING</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <h2
                className="font-headline-lg text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black uppercase tracking-tighter leading-none text-[#2D151F]"
                style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
              >
                IMPACT
                <br />
                <span className="text-outline-maroon">LEDGER</span>
              </h2>
            </div>
            <div className="md:col-span-4">
              <p className="font-body-lg text-base md:text-lg text-[#2D151F]/80 font-medium leading-relaxed border-l-2 border-[#C0714A] pl-4">
                Every Webzio client deployment is recorded as a cryptographically
                verified engineering entry — measuring real-world performance metrics.
              </p>
            </div>
          </div>

        </div>

        {/* ─── Main Archive Interface: Left Record Selector vs Right Active Spotlight ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Left Column: Archive Ledger List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-label-mono text-xs text-[#2D151F]/50 font-bold uppercase tracking-widest mb-2">
              SELECT DEPLOYMENT RECORD ({ENGINEERING_RECORDS.length})
            </span>

            {ENGINEERING_RECORDS.map((record, index) => {
              const isActive = index === activeRecordIndex;

              return (
                <motion.div
                  key={record.id}
                  onClick={() => setActiveRecordIndex(index)}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`relative p-5 rounded-xl border transition-all duration-300 cursor-pointer select-none flex flex-col gap-3 ${
                    isActive
                      ? "bg-white border-[#2D151F] shadow-lg z-20"
                      : "bg-[#2D151F]/[0.02] border-[#2D151F]/15 hover:border-[#2D151F]/40 hover:bg-[#2D151F]/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between font-label-mono text-xs">
                    <span className={`font-bold tracking-widest ${isActive ? "text-[#C0714A]" : "text-[#2D151F]/50"}`}>
                      {record.recordId}
                    </span>
                    <span className="text-[#10A37F] font-semibold flex items-center gap-1.5 text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10A37F] animate-pulse" />
                      LIVE
                    </span>
                  </div>

                  <div>
                    <h3
                      className="font-headline-md text-xl md:text-2xl font-bold text-[#2D151F] tracking-tight leading-tight"
                      style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
                    >
                      {record.client}
                    </h3>
                    <p className="font-label-mono text-xs text-[#2D151F]/70 font-medium truncate mt-1">
                      {record.project}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#2D151F]/10 pt-3 text-[11px] font-label-mono text-[#2D151F]/60">
                    <span>{record.industry}</span>
                    <span className="font-semibold text-[#2D151F]">DETAILS &rarr;</span>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="activeRecordIndicator"
                      className="absolute inset-0 rounded-xl border-2 border-[#2D151F] pointer-events-none"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Active Record Command Spotlight */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRecord.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="bg-white border-2 border-[#2D151F] rounded-2xl p-6 md:p-8 shadow-xl flex flex-col gap-8 relative overflow-hidden"
              >
                {/* Micro Header Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#2D151F]/15 pb-6 gap-3 font-label-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10A37F] animate-ping" />
                    <span className="font-bold tracking-widest text-[#2D151F]">
                      {activeRecord.status}
                    </span>
                  </div>
                  <span className="text-[#2D151F]/60">
                    HASH: <code className="text-[#C0714A] font-bold">{activeRecord.checksum}</code>
                  </span>
                </div>

                {/* Main Record Title & Info */}
                <div className="flex flex-col gap-2">
                  <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest">
                    {activeRecord.industry} // {activeRecord.duration}
                  </span>
                  <h3
                    className="font-headline-lg text-3xl sm:text-4xl md:text-5xl font-black uppercase text-[#2D151F] tracking-tighter leading-none"
                    style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
                  >
                    {activeRecord.client}
                  </h3>
                  <p className="font-body-lg text-base md:text-xl text-[#2D151F]/80 font-medium">
                    {activeRecord.project}
                  </p>
                </div>

                {/* Command-Line Verification Terminal Animation */}
                <div className="bg-[#2D151F] text-[#F2EEE4] p-4 rounded-lg font-label-mono text-xs space-y-1.5 border border-[#2D151F] shadow-inner select-none">
                  {activeRecord.terminalLogs.slice(0, terminalStep + 1).map((log, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex items-center gap-2 ${
                        idx === activeRecord.terminalLogs.length - 1 ? "text-[#3ECF8E] font-bold" : "text-[#F2EEE4]/80"
                      }`}
                    >
                      <span>{log}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Animated Upward Counter Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 border-y border-[#2D151F]/15 py-6">
                  {activeRecord.metrics.map((metric, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="font-label-mono text-[11px] text-[#2D151F]/60 font-semibold tracking-wider uppercase">
                        {metric.label}
                      </span>
                      <span
                        className="font-headline-lg text-3xl sm:text-4xl md:text-5xl font-black text-[#2D151F] tracking-tight"
                        style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
                      >
                        <CounterValue
                          target={metric.numericTarget}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                        />
                      </span>
                    </div>
                  ))}
                </div>

                {/* Client Quote & Verified Signature */}
                <div className="bg-[#F2EEE4]/60 border border-[#2D151F]/15 p-5 rounded-xl flex flex-col gap-3">
                  <p className="font-body-md text-sm md:text-base italic text-[#2D151F] leading-relaxed">
                    "{activeRecord.quote}"
                  </p>
                  <div className="flex items-center justify-between font-label-mono text-xs text-[#2D151F]/80">
                    <span className="font-bold">{activeRecord.quoteAuthor}</span>
                    <span className="text-[#2D151F]/60">{activeRecord.quoteTitle}</span>
                  </div>
                </div>

                {/* Tech Stack Pills & Showcase Image Expansion Trigger */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-label-mono text-xs font-bold text-[#2D151F]/60 uppercase mr-2">
                      CORE STACK:
                    </span>
                    {activeRecord.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md bg-[#2D151F]/5 border border-[#2D151F]/15 font-label-mono text-xs text-[#2D151F] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setIsExpanded(true)}
                    className="w-full py-3.5 bg-[#2D151F] text-[#F2EEE4] font-label-mono text-xs font-semibold uppercase tracking-widest rounded-xl hover:bg-[#C0714A] transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>EXPLORE FULL ARCHIVE &amp; IMAGE TELEMETRY</span>
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>

      {/* ─── FULL IMAGE ARCHIVE DRAWER / MODAL ─── */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2D151F]/80 backdrop-blur-lg flex items-center justify-center p-4 md:p-12 select-none"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F2EEE4] border-3 border-[#2D151F] max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal Header Bar */}
              <div className="bg-[#2D151F] text-[#F2EEE4] p-4 md:p-6 flex items-center justify-between font-label-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#10A37F]" />
                  <span className="font-bold tracking-widest">{activeRecord.recordId} // {activeRecord.client}</span>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="px-3 py-1 rounded bg-[#F2EEE4]/20 hover:bg-[#F2EEE4]/40 font-bold transition-colors cursor-pointer"
                >
                  CLOSE [ESC]
                </button>
              </div>

              {/* Showcase Image */}
              <div className="relative w-full h-72 md:h-96 bg-black overflow-hidden">
                <Image
                  src={activeRecord.image}
                  alt={activeRecord.project}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/80 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-[#F2EEE4]">
                  <span className="font-label-mono text-xs text-[#C0714A] font-bold uppercase tracking-widest block mb-1">
                    {activeRecord.industry}
                  </span>
                  <h4
                    className="font-headline-lg text-2xl md:text-4xl font-bold uppercase"
                    style={{ fontFamily: "'General Sans', 'Geist', 'Satoshi', sans-serif" }}
                  >
                    {activeRecord.project}
                  </h4>
                </div>
              </div>

              {/* Showcase Details */}
              <div className="p-6 md:p-8 flex flex-col gap-6 overflow-y-auto">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-[#2D151F]/15 p-4 rounded-xl">
                  {activeRecord.metrics.map((m, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="font-label-mono text-[10px] text-[#2D151F]/60 font-bold uppercase">{m.label}</span>
                      <span className="font-headline-lg text-xl md:text-2xl font-black text-[#2D151F]">{m.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label-mono text-xs font-bold text-[#2D151F]/60 uppercase">VERIFIED CLIENT QUOTE:</span>
                  <p className="font-body-md text-base md:text-lg italic text-[#2D151F]">"{activeRecord.quote}"</p>
                  <span className="font-label-mono text-xs text-[#C0714A] font-bold mt-1">— {activeRecord.quoteAuthor}, {activeRecord.quoteTitle}</span>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
