"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function KenbyCaseStudyPage() {
  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      <InternalNavbar active="work" />

      {/* ─── CASE STUDY HERO ─── */}
      <header className="relative w-full pt-36 sm:pt-48 pb-16 sm:pb-24 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC]">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
              CASE STUDY // ERNAD BEVERAGES
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            Kenby Operations <br />
            <span className="font-medium text-[#C0714A]">ERP &amp; Inventory System.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            How Webzio replaced manual factory spreadsheets with a unified operational platform that connects bottling lines, warehouse stock, and delivery dispatches in real time.
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#2D151F]/10">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block">CLIENT</span>
              <span className="text-sm font-medium text-[#2D151F]">Ernad Beverages</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block">INDUSTRY</span>
              <span className="text-sm font-medium text-[#2D151F]">Beverage Manufacturing</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block">SERVICE</span>
              <Link href="/services/erp-solutions" className="text-sm font-medium text-[#2D151F] underline hover:text-[#C0714A]">
                ERP Solutions
              </Link>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold block">KEY OUTCOME</span>
              <span className="text-sm font-semibold text-[#C0714A]">99.9% Order Precision</span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── MAIN VISUAL SHOWCASE ─── */}
      <section className="w-full pb-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-5xl mx-auto relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-[#2D151F] border border-[#2D151F]/15 shadow-2xl">
          <Image
            src="/kenby-erp.png"
            alt="Kenby ERP Operations Dashboard"
            fill
            priority
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* ─── NARRATIVE GRID (PROBLEM & SOLUTION) ─── */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10 bg-[#FAF8F3]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-bold">THE CHALLENGE</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
              Scattered paper logs and warehouse inventory discrepancies.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#2D151F]/80 leading-relaxed font-normal">
              Ernad Beverages operated multi-line bottling plants where daily output, warehouse counts, and delivery vehicle dispatches were tracked in physical notebooks and disconnected spreadsheets. Reconciling daily stock against deliveries took hours every evening, leading to delayed orders and unrecorded stock leakage.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-bold">THE SOLUTION</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
              A touch-friendly, unified manufacturing &amp; dispatch cockpit.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#2D151F]/80 leading-relaxed font-normal">
              Webzio engineered the Kenby Operations System: an integrated platform with tablet-optimized shop floor counters, automated warehouse stock decrements upon dispatch, and live driver delivery slips that sync directly with customer accounts.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECONDARY INTERFACE IMAGE ─── */}
      <section className="w-full py-16 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <div className="flex items-center justify-between font-mono text-xs text-[#2D151F]/60">
            <span>SYSTEM INTERFACE // MANUFACTURING VIEW</span>
            <span>SPEC: TOUCH-OPTIMIZED</span>
          </div>
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#2D151F] border border-[#2D151F]/15 shadow-xl">
            <Image
              src="/ernad-showcase.png"
              alt="Kenby Operations System Interface Showcase"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ─── TECHNOLOGIES USED ─── */}
      <section className="w-full py-16 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#C0714A] font-semibold block mb-1">
              TECHNOLOGY STACK
            </span>
            <span className="text-lg font-medium text-[#2D151F]">Engineered with High-Integrity Tools</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"].map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-full bg-[#F4F3DC] border border-[#2D151F]/15 font-mono text-xs font-semibold text-[#2D151F]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FOOTER ─── */}
      <section className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] text-center border-t border-[#2D151F]">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF8F3]">
            Looking to digitize your operations <br />
            <span className="text-[#C0714A] font-medium">with similar precision?</span>
          </h2>
          <p className="font-sans text-base text-[#FAF8F3]/75 max-w-xl font-normal leading-relaxed">
            Tell us about your production or inventory challenges. We&apos;ll help you engineer a system built to scale.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-colors"
            >
              <span>START A PROJECT</span>
              <span>→</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-[#FAF8F3]/20 text-[#FAF8F3] px-6 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-medium hover:bg-[#FAF8F3]/10 transition-colors"
            >
              <span>View All Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── MINIMAL FOOTER ─── */}
      <footer className="w-full py-12 px-margin-mobile md:px-margin-desktop bg-[#FFFFFF] border-t border-[#2D151F]/10 font-sans text-xs text-[#2D151F]/55">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-[#2D151F] tracking-wider">WEBZIO TECHNOLOGY</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/work" className="text-[#2D151F] font-semibold">Work</Link>
            <Link href="/about" className="hover:text-[#2D151F]">About</Link>
            <Link href="/services" className="hover:text-[#2D151F]">Services</Link>
            <Link href="/contact" className="hover:text-[#2D151F]">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
