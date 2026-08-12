"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export interface ProjectIndexItem {
  id: string;
  num: string;
  client: string;
  title: string;
  domain: string;
  challenge: string;
  solution: string;
  metricLabel: string;
  metricValue: string;
  techStack: string[];
  year: string;
}

const PROJECTS: ProjectIndexItem[] = [
  {
    id: "kenby-erp",
    num: "01",
    client: "Ernad Beverages",
    title: "Kenby ERP Orchestration",
    domain: "Enterprise Infrastructure",
    challenge: "Beverage manufacturing telemetry was fragmented across physical logs and high-latency spreadsheets, stalling real-time inventory decisions.",
    solution: "We engineered a real-time reactive ERP platform centralizing inventory, automated batch tracking, and millisecond-accurate dispatch pipelines.",
    metricLabel: "Traceability",
    metricValue: "99.9% Batch Accuracy",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "AWS Edge"],
    year: "2026",
  },
  {
    id: "billaura",
    num: "02",
    client: "BillAura Technologies",
    title: "BillAura Financial Engine",
    domain: "SaaS & Cloud Routing",
    challenge: "B2B client billing systems experienced database locks and query timeouts during monthly high-throughput invoice cycles.",
    solution: "We restructured their database layer and built a distributed task queue utilizing Go to parallelize invoice calculations.",
    metricLabel: "Throughput Speed",
    metricValue: "300% Invoicing Speedup",
    techStack: ["React", "TypeScript", "Go", "GraphQL", "Kubernetes"],
    year: "2026",
  },
  {
    id: "adotzee",
    num: "03",
    client: "Adotzee Education",
    title: "Adotzee Smart Admits",
    domain: "AI Integration Systems",
    challenge: "University applicants faced slow verification timelines due to manually audited eligibility protocols.",
    solution: "We deployed automated eligibility parsing pipelines using intelligent heuristic engines to decrease evaluation times.",
    metricLabel: "Conversions",
    metricValue: "120k+ Successful Admits",
    techStack: ["Next.js", "ASP.NET Core", "SQL Server", "AI Engine"],
    year: "2025",
  },
  {
    id: "ramzi-green",
    num: "04",
    client: "Ramzi Green Living",
    title: "Ramzi Headless Store",
    domain: "Full-Stack Web Architectures",
    challenge: "Traditional e-commerce platforms restricted customization and created loading latency under spikes in social traffic.",
    solution: "We developed a headless e-commerce store with statically generated pages and edge-cached product catalogs.",
    metricLabel: "Core Web Vital",
    metricValue: "60ms Time-to-First-Byte",
    techStack: ["Next.js", "Shopify GraphQL API", "TailwindCSS", "Stripe"],
    year: "2025",
  },
  {
    id: "aquora-erp",
    num: "05",
    client: "Aquora Water Systems",
    title: "Aquora Dispatch Telemetry",
    domain: "Mobile Logistics Platforms",
    challenge: "Massive water distribution fleets suffered from inefficient route scheduling and offline telemetry sync issues.",
    solution: "We built a React Native app with local-first offline syncing and dynamically updated routing algorithms.",
    metricLabel: "Efficiency",
    metricValue: "40% Fuel Cost Reduction",
    techStack: ["React Native", "Node.js", "PostgreSQL", "Google Maps API"],
    year: "2026",
  },
  {
    id: "tidymimo",
    num: "06",
    client: "Tidymimo Hygiene Co.",
    title: "Tidymimo Procurement Portal",
    domain: "Full-Stack Web Architectures",
    challenge: "B2B purchasers experienced friction navigating inventory catalogs and tracking complex order manifests.",
    solution: "We designed a streamlined, decoupled procurement portal integrated directly with real-time stock systems.",
    metricLabel: "Procurement Volume",
    metricValue: "12M+ Units Dispatched",
    techStack: ["Next.js", "Payload CMS", "TailwindCSS", "Razorpay"],
    year: "2025",
  },
];

const DIRECTIVES = [
  {
    id: "01",
    label: "Zero Ornamental Debt",
    desc: "We write clean, strictly typed code and design purposeful interfaces. No decoration, no visual bloat, zero architectural compromise.",
  },
  {
    id: "02",
    label: "Latency is a Flaw",
    desc: "Performance is not optional. We deploy lightweight edge workers, optimized database indices, and sub-50ms APIs.",
  },
  {
    id: "03",
    label: "Decoupled Architecture",
    desc: "Systems are engineered to fail gracefully. We split complex monoliths into modular, scalable, and independent services.",
  },
  {
    id: "04",
    label: "Uncompromising Detail",
    desc: "From strict type verification to responsive fluid layout ratios, we audit every execution parameter.",
  },
];

export default function WorkPage() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-inter overflow-x-hidden">
      {/* Dynamic Island Navigation Component */}
      <InternalNavbar active="work" />

      {/* Statement Header Section */}
      <header className="relative w-full pt-36 sm:pt-48 pb-20 px-margin-mobile md:px-margin-desktop border-b border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            TRACK RECORD
          </span>
          <h1 className="font-display-hero text-4xl sm:text-6xl md:text-7xl font-black text-[#2D151F] leading-[1.04] tracking-tight">
            We build systems <br />
            <span className="font-serif italic font-normal text-[#C0714A]">that execute with clarity.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-[#2D151F]/80 leading-relaxed font-normal max-w-2xl pt-2">
            No placeholder images. No cosmetic grids. The strength of Webzio software is proven in code execution, high system reliability, and measurable performance results.
          </p>
        </div>
      </header>

      {/* Interactive Work Index (Text-Only Editorial List) */}
      <main className="w-full py-16 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl mx-auto flex flex-col">
          
          {/* Section Header */}
          <div className="pb-8 border-b border-[#2D151F]/10 mb-8 flex justify-between items-end">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#2D151F]/50 font-bold">
              [ CASE STUDIES INDEX ]
            </span>
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#2D151F]/50 hidden sm:inline">
              SELECT ITEM TO UNLOCK DATA
            </span>
          </div>

          {/* List Flow */}
          <div className="flex flex-col">
            {PROJECTS.map((project, idx) => {
              const isHovered = hoveredIdx === idx;
              const isExpanded = expandedIdx === idx;

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                  className="border-b border-[#2D151F]/10 py-8 cursor-pointer transition-all duration-300 relative group"
                >
                  {/* Hover Accent Bar */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C0714A] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />

                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pl-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-label-mono text-xs font-bold text-[#C0714A]">
                        {project.num}
                      </span>
                      <h2 className="font-display-hero text-2xl sm:text-4xl font-extrabold text-[#2D151F] group-hover:text-[#C0714A] transition-colors duration-300">
                        {project.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4 text-right">
                      <span className="font-label-mono text-xs uppercase tracking-wider text-[#2D151F]/50">
                        {project.domain}
                      </span>
                      <span className="font-label-mono text-xs text-[#2D151F]/30">{project.year}</span>
                    </div>
                  </div>

                  {/* Expandable Case Narrative Panel */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-4 pr-4"
                      >
                        <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-8 text-[#2D151F]">
                          
                          {/* Narrative Columns */}
                          <div className="md:col-span-8 flex flex-col gap-4">
                            <div>
                              <span className="font-label-mono text-[10px] text-[#2D151F]/50 uppercase tracking-widest block mb-1">
                                CHALLENGE
                              </span>
                              <p className="font-body-md text-sm text-[#2D151F]/80 leading-relaxed font-normal">
                                {project.challenge}
                              </p>
                            </div>
                            <div>
                              <span className="font-label-mono text-[10px] text-[#2D151F]/50 uppercase tracking-widest block mb-1">
                                SOLUTION
                              </span>
                              <p className="font-body-md text-sm text-[#2D151F]/80 leading-relaxed font-normal">
                                {project.solution}
                              </p>
                            </div>
                          </div>

                          {/* Metric & Tech Stack */}
                          <div className="md:col-span-4 flex flex-col gap-6 border-t md:border-t-0 md:border-l border-[#2D151F]/10 pt-6 md:pt-0 md:pl-6">
                            <div>
                              <span className="font-label-mono text-[10px] text-[#C0714A] uppercase tracking-widest block mb-1 font-bold">
                                KEY METRIC
                              </span>
                              <span className="font-display-hero text-2xl font-bold text-[#2D151F]">
                                {project.metricValue}
                              </span>
                            </div>

                            <div>
                              <span className="font-label-mono text-[10px] text-[#2D151F]/50 uppercase tracking-widest block mb-1">
                                INFRASTRUCTURE
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {project.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="font-label-mono text-[10px] text-[#2D151F]/70 bg-[#2D151F]/5 px-2 py-0.5 rounded"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>
      </main>

      {/* Engineering Principles / Capabilities List */}
      <section className="w-full py-20 px-margin-mobile md:px-margin-desktop border-t border-b border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            ENGINEERING PRINCIPLES
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
            {DIRECTIVES.map((directive) => (
              <div key={directive.id} className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-label-mono text-xs text-[#C0714A] font-bold">{directive.id}</span>
                  <h3 className="font-display-hero text-lg font-bold text-[#2D151F]">{directive.label}</h3>
                </div>
                <p className="font-body-md text-xs text-[#2D151F]/70 leading-relaxed font-normal">
                  {directive.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Text-Focused CTA Inquiry Trigger */}
      <section className="w-full py-24 sm:py-36 bg-[#FFFFFF] text-[#2D151F] text-center px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold bg-[#C0714A]/10 px-3 py-1 rounded-full">
            INQUIRY
          </span>

          <h2 className="font-display-hero text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#2D151F] tracking-tight leading-tight max-w-2xl">
            Let&apos;s build software that quietly speaks for itself.
          </h2>

          <p className="font-body-lg text-body-lg text-[#2D151F]/80 max-w-xl font-normal leading-relaxed">
            Collaborate with our team of senior systems engineers and product designers to build your next scale-ready platform.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#FAF8F3] border-2 border-[#2D151F] px-8 py-3.5 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-bold transition-all duration-300 hover:bg-[#8B4D62] hover:border-[#8B4D62] shadow-xl active:scale-95"
            >
              <span>Get In Touch</span>
              <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                  <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                  <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                </svg>
              </span>
            </Link>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-transparent text-[#2D151F] border-2 border-[#2D151F]/20 px-8 py-3.5 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-semibold transition-all duration-300 hover:border-[#2D151F] hover:bg-[#2D151F]/5"
            >
              <span>Browse Docs</span>
            </a>
          </div>
        </div>

        {/* Minimalist Footer Bar */}
        <div className="max-w-4xl mx-auto mt-24 pt-12 border-t border-[#2D151F]/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-label-mono text-xs text-[#2D151F]/60">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-bold tracking-widest text-[#2D151F]">WEBZIO INT.</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/work" className="text-[#2D151F] font-bold">Work</Link>
            <Link href="/about" className="hover:text-[#2D151F] transition-colors">About</Link>
            <Link href="/services" className="hover:text-[#2D151F] transition-colors">Services</Link>
            <Link href="/#contact" className="hover:text-[#2D151F] transition-colors">Contact</Link>
          </nav>
        </div>
      </section>
    </div>
  );
}
