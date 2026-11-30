"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  builtFor: string;
  solution: string;
  impactLabel: string;
  impactValue: string;
  image: string;
  secondaryImage?: string;
  theme: "light" | "dark";
}

const PROJECTS: ProjectItem[] = [
  {
    id: "kenby-erp",
    num: "01",
    title: "Kenby Operations System",
    subtitle: "Business Operations & Inventory",
    client: "Ernad Beverages",
    category: "Business Operations",
    year: "2026",
    summary: "An integrated business platform that brings bottling tracking, inventory management, and daily dispatch into one place.",
    builtFor: "Beverage Manufacturing & Distribution",
    solution: "We replaced manual spreadsheets with a live operational platform that connects factory floors, warehouse stock, and delivery teams in real time.",
    impactLabel: "Dispatch Precision",
    impactValue: "99.9% Order Accuracy",
    image: "/kenby-erp.png",
    secondaryImage: "/ernad-showcase.png",
    theme: "dark",
  },
  {
    id: "billaura",
    num: "02",
    title: "BillAura Financial Engine",
    subtitle: "Billing & Invoicing Automation",
    client: "BillAura Technologies",
    category: "Financial Systems",
    year: "2026",
    summary: "A high-speed financial management platform that automates client invoicing, payment reconciliation, and monthly reporting.",
    builtFor: "High-Volume B2B Enterprises",
    solution: "We rebuilt their core billing pipeline to eliminate system lockups during peak invoice cycles, keeping financial records instant and accurate.",
    impactLabel: "Billing Speedup",
    impactValue: "300% Faster Cycles",
    image: "/billaura-accounting.png",
    theme: "light",
  },
  {
    id: "adotzee",
    num: "03",
    title: "Adotzee Online Admissions",
    subtitle: "Student Admissions & Enrollment",
    client: "Adotzee Education",
    category: "Education Platform",
    year: "2025",
    summary: "An online student application portal that helps applicants discover programs, submit records, and receive instant feedback.",
    builtFor: "Higher Education Institutions",
    solution: "We streamlined the application review workflow with automated verification tools, drastically reducing evaluation wait times.",
    impactLabel: "Student Enrollment",
    impactValue: "120,000+ Students",
    image: "/adotzee-platform.png",
    theme: "dark",
  },
  {
    id: "ramzi-green",
    num: "04",
    title: "Ramzi Online Storefront",
    subtitle: "Digital Storefront & Commerce",
    client: "Ramzi Green Living",
    category: "E-Commerce",
    year: "2025",
    summary: "A modern online storefront crafted for sustainable lifestyle products with zero-lag product browsing and instant checkout.",
    builtFor: "Sustainable Consumer Retail",
    solution: "We designed a high-end visual store experience optimized for mobile shoppers and social media shopping campaigns.",
    impactLabel: "Page Load Speed",
    impactValue: "Instant 60ms Load",
    image: "/ramzi-green.png",
    theme: "light",
  },
  {
    id: "aquora-erp",
    num: "05",
    title: "Aquzio ERP",
    subtitle: "Water Manufacturing ERP",
    client: "Mineral manufactures",
    category: "Water Manufacturing ERP",
    year: "2026",
    summary: "A complete business management system built for packaged drinking-water manufacturers to manage their day-to-day operations from one place.",
    builtFor: "Packaged Drinking Water Manufacturers",
    solution: "Aquora helps water manufacturing companies manage stock, production, raw materials, sales, accounts, customers, and daily manufacturing operations through one connected system.",
    impactLabel: "Operational Impact",
    impactValue: "Connected Operations",
    image: "/aquora-erp.png",
    theme: "dark",
  },
  {
    id: "tidymimo",
    num: "06",
    title: "Tidymimo B2B Portal",
    subtitle: "Wholesale Ordering & Supplies",
    client: "Tidymimo Hygiene Co.",
    category: "B2B Procurement",
    year: "2025",
    summary: "A streamlined B2B ordering portal connecting commercial buyers directly with real-time warehouse stock and order tracking.",
    builtFor: "Hygiene & Commercial Supply",
    solution: "We simplified complex B2B wholesale purchasing into a clean, 3-click ordering workflow with automated reorder reminders.",
    impactLabel: "Units Dispatched",
    impactValue: "12M+ Dispatched",
    image: "/tidymimo-ecommerce.png",
    theme: "light",
  },
  {
    id: "ziotools",
    num: "07",
    title: "ZioTools Utilities Suite",
    subtitle: "Privacy-First Client-Side Web Tools",
    client: "ZioTools Platform",
    category: "Browser Utilities Suite",
    year: "2026",
    summary: "An ultra-fast, 100% client-side web utility platform featuring 97+ privacy-first tools for developers, students, and digital creators.",
    builtFor: "Developers & Digital Workers",
    solution: "We engineered a zero-server-upload architecture using Next.js 16 and Web APIs so that data stays strictly in client memory with offline PWA support.",
    impactLabel: "Platform Scope",
    impactValue: "97+ Tools &bull; 0 Uploads",
    image: "/images/ziotools-preview.png",
    theme: "dark",
  },
  {
    id: "syncmie",
    num: "08",
    title: "SyncMie Smart NFC Platform",
    subtitle: "Contactless Networking & 3D Studio",
    client: "SyncMie Retail",
    category: "Smart Hardware & Networking",
    year: "2026",
    summary: "Contactless NFC business cards and digital networking platform featuring interactive 3D card customization and instant profile transmission.",
    builtFor: "Professionals & Enterprises",
    solution: "We combined high-frequency NFC chip integration with a Three.js 3D WebGL customizer and a high-security NestJS backend for real-time contact sharing.",
    impactLabel: "Interaction Speed",
    impactValue: "1-Tap Tap-to-Share",
    image: "/images/syncmie-card.png",
    theme: "light",
  },

];

export default function WorkPage() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  // Main Page Scroll Tracking
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden"
    >
      {/* Dynamic Navbar */}
      <InternalNavbar active="work" />

      {/* =========================================================
          SECTION 01 — REFINED HERO (Matching Homepage Aesthetics)
         ========================================================= */}
      <header className="relative w-full pt-36 sm:pt-48 pb-16 sm:pb-24 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC]">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">

          {/* Subtle Homepage Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/50">
              SELECTED WORK
            </span>
          </motion.div>

          {/* Refined Homepage Headline (font-weight: 400-500, clamp scale) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.02] max-w-4xl"
          >
            A collection of digital experiences built for{" "}
            <span className="font-medium text-[#C0714A]">real businesses.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-base sm:text-lg text-[#2D151F]/70 font-normal leading-relaxed max-w-2xl pt-2"
          >
            We design and engineer business systems, custom software, and online platforms tailored around how modern teams operate and grow.
          </motion.p>

          <div className="flex items-center gap-4 pt-4 text-xs text-[#2D151F]/45 font-medium tracking-wide">
            <span>08 FEATURED PROJECTS</span>
            <span>•</span>
            <span>SCROLL DOWN TO UNFOLD THE STACK ↓</span>
          </div>

        </div>
      </header>

      {/* =========================================================
          SECTION 02 — PHYSICAL STACKED PROJECT CARDS SYSTEM
         ========================================================= */}
      <main className="w-full relative pb-32">
        <div className="max-w-6xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-12 sm:gap-20">
          {PROJECTS.map((project, idx) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={PROJECTS.length}
              onOpenModal={() => setActiveModalProject(project)}
            />
          ))}
        </div>
      </main>

      {/* =========================================================
          INTERACTIVE CASE STUDY MODAL
         ========================================================= */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProject(null)}
            className="fixed inset-0 z-50 bg-[#2D151F]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#F4F3DC] text-[#2D151F] rounded-[28px] overflow-hidden shadow-2xl border border-[#2D151F]/15 my-auto max-h-[90vh] flex flex-col font-sans"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 border-b border-[#2D151F]/10 flex items-center justify-between bg-[#FAF8F3]">
                <div>
                  <span className="font-sans text-xs font-semibold text-[#C0714A] uppercase tracking-wider">
                    PROJECT CASE STUDY — {activeModalProject.num}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-[-0.03em]">
                    {activeModalProject.title}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveModalProject(null)}
                  className="w-9 h-9 rounded-full bg-[#2D151F] text-[#FAF8F3] flex items-center justify-center font-medium text-base hover:bg-[#C0714A] transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-8">

                {/* Main Screenshot */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#2D151F] border border-[#2D151F]/10 shadow-md">
                  <Image
                    src={activeModalProject.image}
                    alt={`${activeModalProject.title} — ${activeModalProject.builtFor}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 rounded-2xl bg-[#2D151F]/5 border border-[#2D151F]/10">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block mb-1">
                      CLIENT
                    </span>
                    <span className="font-sans text-base font-medium text-[#2D151F]">
                      {activeModalProject.client}
                    </span>
                  </div>

                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block mb-1">
                      INDUSTRY
                    </span>
                    <span className="font-sans text-base font-medium text-[#2D151F]">
                      {activeModalProject.builtFor}
                    </span>
                  </div>

                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block mb-1">
                      KEY RESULT
                    </span>
                    <span className="font-sans text-base font-semibold text-[#C0714A]">
                      {activeModalProject.impactValue}
                    </span>
                  </div>
                </div>

                {/* Plain Language Narrative */}
                <div className="space-y-3">
                  <h4 className="font-sans text-lg font-medium text-[#2D151F] tracking-tight">
                    Business Purpose & Custom Deliverable
                  </h4>
                  <p className="font-sans text-base text-[#2D151F]/80 leading-relaxed font-normal">
                    {activeModalProject.summary}
                  </p>
                  <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal pt-1">
                    {activeModalProject.solution}
                  </p>
                </div>

                {/* Secondary Image if Available */}
                {activeModalProject.secondaryImage && (
                  <div className="space-y-3 pt-3 border-t border-[#2D151F]/10">
                    <span className="font-sans text-[10px] uppercase tracking-wider text-[#2D151F]/50 font-semibold block">
                      SYSTEM INTERFACE VIEW
                    </span>
                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#2D151F] border border-[#2D151F]/10">
                      <Image
                        src={activeModalProject.secondaryImage}
                        alt={`${activeModalProject.title} Interface View — Webzio Technology`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}

                {/* Modal Footer CTA */}
                <div className="pt-6 border-t border-[#2D151F]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <Link
                    href={
                      activeModalProject.id === "kenby-erp"
                        ? "/work/kenby-erp"
                        : activeModalProject.id === "billaura"
                        ? "/work/billaura"
                        : activeModalProject.id === "adotzee"
                        ? "/work/adotzee"
                        : activeModalProject.id === "ramzi-green"
                        ? "/work/ramzi-green"
                        : activeModalProject.id === "aquora-erp"
                        ? "/aquzio"
                        : activeModalProject.id === "tidymimo"
                        ? "/work/tidymimo"
                        : activeModalProject.id === "ziotools"
                        ? "/work/ziotools"
                        : activeModalProject.id === "syncmie"
                        ? "/work/syncmie"
                        : "/work"
                    }
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#C0714A] hover:underline"
                  >
                    <span>Read Full Case Study</span>
                    <span>→</span>
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setActiveModalProject(null)}
                    className="inline-flex items-center gap-2.5 bg-[#2D151F] text-[#FAF8F3] px-6 py-3 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
                  >
                    <span>START A PROJECT</span>
                    <span>→</span>
                  </Link>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── PROPRIETARY PRODUCTS & DIGITAL PLATFORMS ─── */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 sm:px-12 py-16 border-t border-[#2D151F]/10">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2D151F]/10 pb-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-semibold">
                  PROPRIETARY ECOSYSTEM
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
                Our Products &amp; Digital Platforms
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#2D151F]/70 max-w-md">
              Flagship digital products and software platforms conceived, engineered, and operated by Webzio Technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Aquzio",
                badge: "Packaged Water Manufacturing ERP",
                desc: "An end-to-end industrial management system for packaged drinking water plants to manage production output, 20L jars, inventory, distributor allocation, and sales.",
                liveUrl: "https://aquzio.webziotech.in/",
                detailUrl: "/aquzio",
                tech: [".NET Core", "Clean Architecture", "PostgreSQL", "React 19"],
              },
              {
                title: "BillAura",
                badge: "Financial Billing & Invoicing Automation",
                desc: "Enterprise accounting and automated billing platform designed to eliminate invoicing bottlenecks, handle high transaction volumes, and streamline month-end reconciliation.",
                liveUrl: "https://billaura.webziotech.in/",
                detailUrl: "/work/billaura",
                tech: ["NestJS", "MySQL", "TypeScript", "React 19"],
              },
              {
                title: "ZioTools",
                badge: "Privacy-First Web Utilities Suite",
                desc: "A high-speed suite of 97+ online utilities running 100% client-side with zero data uploads, complete user privacy, and offline progressive web app support.",
                liveUrl: "https://ziotools.webziotech.in/",
                detailUrl: "/work/ziotools",
                tech: ["Next.js 16", "React 19", "Tailwind CSS v4", "PWA"],
              },
              {
                title: "SyncMie",
                badge: "Smart NFC Hardware & Networking SaaS",
                desc: "Contactless NFC business cards and digital networking platform featuring real-time 3D card customization, instant contact sharing, and lead capture.",
                liveUrl: "https://syncmie.webziotech.in/",
                detailUrl: "/work/syncmie",
                isExternal: false,
                tech: ["NestJS", "Three.js", "PostgreSQL", "React 18"],
              },
              {
                title: "Taptch",
                badge: "Physical NFC Hardware & Identity",
                desc: "A premium NFC business and personal card brand, combining physical PVC and metal cards with seamless digital identity experiences.",
                liveUrl: "https://www.taptch.com/",
                detailUrl: "https://www.taptch.com/",
                isExternal: true,
                tech: ["NFC NTAG216", "Digital Profiles", "Cloud Networking"],
              },
              {
                title: "Edrops",
                badge: "Water Logistics & Delivery",
                desc: "A technology-driven water delivery platform providing route optimization, on-demand dispatch, and regional distributor fulfillment.",
                liveUrl: "https://www.edrops.in/",
                detailUrl: "https://www.edrops.in/",
                isExternal: true,
                tech: ["Logistics Engine", "Fleet Telemetry", "Real-Time Dispatch"],
              },
            ].map((prod) => (
              <div
                key={prod.title}
                className="p-8 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-all duration-300 flex flex-col justify-between gap-6 shadow-sm hover:shadow-lg"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
                      {prod.badge}
                    </span>
                    <a
                      href={prod.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#2D151F]/70 hover:text-[#C0714A] flex items-center gap-1 transition-colors"
                    >
                      <span>Official Subdomain</span>
                      <span>↗</span>
                    </a>
                  </div>
                  <h3 className="font-sans text-2xl font-semibold text-[#2D151F]">
                    {prod.title}
                  </h3>
                  <p className="font-sans text-sm text-[#2D151F]/80 leading-relaxed">
                    {prod.desc}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-[#2D151F]/10">
                  <div className="flex flex-wrap gap-2">
                    {prod.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono bg-[#2D151F]/5 text-[#2D151F]/80 px-2.5 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    {prod.isExternal ? (
                      <a
                        href={prod.detailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors flex items-center gap-1.5"
                      >
                        <span>Visit Official Platform</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <Link
                        href={prod.detailUrl}
                        className="font-mono text-xs uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors flex items-center gap-1.5"
                      >
                        <span>Explore Architecture &amp; Deep-Dive</span>
                        <span>→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CRAWLABLE CASE STUDY DIRECTORY ─── */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 sm:px-12 py-16 border-t border-[#2D151F]/10">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#2D151F]/10 pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-semibold">
              FEATURED CLIENT ARCHIVE
            </span>
            <span className="font-mono text-[10px] text-[#2D151F]/50">
              08 DETAILED CASE STUDIES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {[
              {
                title: "Kenby Operations System",
                client: "Ernad Beverages",
                category: "Manufacturing ERP",
                href: "/work/kenby-erp",
                impact: "99.9% Order Precision",
              },
              {
                title: "BillAura Financial Engine",
                client: "BillAura Technologies",
                category: "Billing Automation",
                href: "/work/billaura",
                impact: "300% Faster Cycles",
              },
              {
                title: "ZioTools Utilities Suite",
                client: "Webzio Platform",
                category: "Browser Utilities",
                href: "/work/ziotools",
                impact: "97+ Tools &bull; 0 Uploads",
              },
              {
                title: "SyncMie Smart NFC Platform",
                client: "SyncMie Retail",
                category: "Smart NFC Hardware",
                href: "/work/syncmie",
                impact: "1-Tap Tap-to-Share",
              },
              {
                title: "Adotzee Online Admissions",
                client: "Adotzee Education",
                category: "Education Portal",
                href: "/work/adotzee",
                impact: "120,000+ Students",
              },
              {
                title: "Ramzi Online Storefront",
                client: "Ramzi Green Living",
                category: "Sustainable Retail",
                href: "/work/ramzi-green",
                impact: "Instant 60ms Load",
              },
              {
                title: "Aquzio Water Plant ERP",
                client: "Bottled Water Industry",
                category: "Plant Management",
                href: "/aquzio",
                impact: "Zero Jar Leakage",
              },
              {
                title: "Tidymimo B2B Portal",
                client: "Tidymimo Hygiene Co.",
                category: "Procurement SaaS",
                href: "/work/tidymimo",
                impact: "12M+ Units Dispatched",
              },
            ].map((cs, idx) => (
              <Link
                key={idx}
                href={cs.href}
                className="group p-6 rounded-2xl bg-[#FFFFFF] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-all duration-300 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
                      {cs.client}
                    </span>
                    <span className="font-mono text-[10px] text-[#2D151F]/50">
                      {cs.category}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-medium text-[#2D151F] group-hover:text-[#C0714A] transition-colors">
                    {cs.title}
                  </h3>
                </div>
                <div className="pt-3 border-t border-[#2D151F]/5 flex items-center justify-between text-xs font-semibold text-[#2D151F]">
                  <span>{cs.impact}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 03 — FINAL CLOSING CALL TO ACTION
         ========================================================= */}
      <section className="relative w-full py-28 sm:py-36 bg-[#FFFFFF] text-[#2D151F] px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10 font-sans">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6 relative z-10">

          <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#C0714A] font-semibold bg-[#C0714A]/10 px-4 py-1.5 rounded-full">
            START A CONVERSATION
          </span>

          <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.06] max-w-2xl">
            Have something <br />
            <span className="font-medium text-[#C0714A]">worth building?</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#2D151F]/75 max-w-xl font-normal leading-relaxed">
            Tell us what you&apos;re trying to build, improve or grow. We&apos;ll help you find the right digital solution for your business.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#FAF8F3] border-2 border-[#2D151F] px-8 py-3.5 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 hover:bg-[#C0714A] hover:border-[#C0714A] shadow-lg active:scale-95"
            >
              <span>START A PROJECT</span>
              <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                  <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                  <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                </svg>
              </span>
            </Link>

            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-2 bg-transparent text-[#2D151F] border-2 border-[#2D151F]/20 px-8 py-3.5 rounded-full font-sans text-xs tracking-wider uppercase font-medium transition-all duration-300 hover:border-[#2D151F] hover:bg-[#2D151F]/5"
            >
              <span>EXPLORE SERVICES</span>
            </Link>
          </div>

        </div>

        {/* Minimalist Footer Bar */}
        <div className="max-w-6xl mx-auto mt-24 pt-12 border-t border-[#2D151F]/10 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans text-xs text-[#2D151F]/55">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-[#2D151F] tracking-wider">WEBZIO TECHNOLOGY</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/work" className="text-[#2D151F] font-semibold">Work</Link>
            <Link href="/about" className="hover:text-[#2D151F] transition-colors">About</Link>
            <Link href="/services" className="hover:text-[#2D151F] transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-[#2D151F] transition-colors">Contact</Link>
          </nav>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   STACKED PROJECT CARD COMPONENT (Physical Overlapping Sheet)
   ========================================================= */
interface StackedProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onOpenModal: () => void;
}

function StackedProjectCard({
  project,
  index,
  total,
  onOpenModal,
}: StackedProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll Progress for Stack Motion
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Layered Multi-Speed Displacements inside Panel
  const panelY = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], ["40px", "0px", "-20px", "-40px"]);
  const panelScale = useTransform(scrollYProgress, [0.1, 0.4, 0.8, 1], [0.96, 1.0, 0.98, 0.95]);
  const panelRotate = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [index % 2 === 0 ? 0.8 : -0.8, 0, index % 2 === 0 ? -0.8 : 0.8]);

  const isDark = project.theme === "dark";
  const bgClass = isDark ? "bg-[#2D151F] text-[#F4F3DC]" : "bg-[#FFFFFF] text-[#2D151F]";
  const borderClass = isDark ? "border-[#F4F3DC]/15" : "border-[#2D151F]/10";
  const textMuted = isDark ? "text-[#F4F3DC]/70" : "text-[#2D151F]/70";

  return (
    <motion.div
      ref={cardRef}
      style={{
        y: panelY,
        scale: panelScale,
        rotate: panelRotate,
      }}
      className={`sticky top-28 w-full min-h-[72vh] sm:min-h-[78vh] rounded-[28px] p-6 sm:p-12 shadow-2xl border ${borderClass} ${bgClass} flex flex-col justify-between overflow-hidden transition-all duration-300 group cursor-pointer`}
      onClick={onOpenModal}
    >
      {/* Top Bar: Number & Project Name */}
      <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs font-semibold text-[#C0714A]">
              PROJECT {project.num} / 0{total}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-xs opacity-50 uppercase tracking-wider">
              {project.year}
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.035em] leading-tight">
            {project.title}
          </h2>
        </div>

        <span className={`font-sans text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-full font-medium ${isDark ? "bg-[#F4F3DC]/10 text-[#F4F3DC]" : "bg-[#2D151F]/5 text-[#2D151F]"
          }`}>
          {project.category}
        </span>
      </div>

      {/* Center Visual Canvas (Large Screenshot) */}
      <div className="my-6 relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-black/20 border border-current/10 group-hover:shadow-xl transition-shadow duration-500">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category} engineered by Webzio Technology`}
          fill
          sizes="(max-width: 1024px) 100vw, 80vw"
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-103"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="font-sans text-[11px] uppercase tracking-wider bg-[#2D151F]/90 backdrop-blur-md text-[#F4F3DC] px-3.5 py-1.5 rounded-full font-semibold border border-[#F4F3DC]/15">
            {project.client}
          </span>

          <Link
            href={project.id === "aquora-erp" ? "/aquzio" : `/work/${project.id}`}
            aria-label={`Read ${project.title} Case Study`}
            className="w-8 h-8 rounded-full bg-[#C0714A] text-[#FAF8F3] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform"
          >
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
              <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.06z" />
              <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom Row: Category & Plain Language Narrative */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-4 border-t border-current/10 font-sans">

        <div className="md:col-span-4 flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
            BUILT FOR
          </span>
          <span className="text-sm font-medium">
            {project.builtFor}
          </span>
        </div>

        <div className="md:col-span-5 flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
            BUSINESS SOLUTION
          </span>
          <p className={`text-xs sm:text-sm font-normal leading-relaxed ${textMuted}`}>
            {project.summary}
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col items-start md:items-end gap-1">
          <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
            OUTCOME
          </span>
          <span className="text-base sm:text-lg font-semibold text-[#C0714A]">
            {project.impactValue}
          </span>
        </div>

      </div>
    </motion.div>
  );
}
