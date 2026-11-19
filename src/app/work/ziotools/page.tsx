"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function ZioToolsCaseStudyPage() {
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
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
              PROPRIETARY PLATFORM // ZIOTOOLS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            ZioTools Privacy-First <br />
            <span className="font-medium text-[#C0714A]">Client-Side Utilities Suite.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            How Webzio engineered an ultra-fast, 100% client-side privacy-first web utility suite featuring 97+ browser tools with zero server data collection and instant offline PWA execution.
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#2D151F]/10">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">PLATFORM</span>
              <span className="text-sm font-medium text-[#2D151F]">ZioTools</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">CATEGORY</span>
              <span className="text-sm font-medium text-[#2D151F]">Browser Utilities</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">TECH STACK</span>
              <span className="text-sm font-medium text-[#2D151F]">Next.js 16 &bull; React 19</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">KEY OUTCOME</span>
              <span className="text-sm font-semibold text-[#C0714A]">97+ Tools &bull; 0 Uploads</span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── SHOWCASE IMAGE ─── */}
      <section className="w-full px-margin-mobile md:px-margin-desktop pb-16 sm:pb-24">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-[#2D151F]/15 shadow-2xl relative bg-[#090D16] aspect-[16/9]">
          <Image
            src="/images/ziotools-preview.png"
            alt="ZioTools Suite Interface Preview"
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
      </section>

      {/* ─── CASE STUDY CONTENT ─── */}
      <main className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop pb-24 sm:pb-32 flex flex-col gap-16 sm:gap-20">
        {/* The Problem */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A]" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-semibold">
              The Problem
            </h2>
          </div>
          <h3 className="text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
            The privacy dilemma of everyday online tools.
          </h3>
          <p className="text-base sm:text-lg text-[#2D151F]/80 leading-relaxed">
            Developers, writers, and digital workers routinely use web-based formatters, encoders, calculators, and PDF splitters. Unfortunately, the vast majority of existing utility sites harvest sensitive clipboard data, send proprietary code snippets to remote servers, and overwhelm users with intrusive ad scripts.
          </p>
        </section>

        {/* The Engineering Solution */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A]" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-semibold">
              The Architecture
            </h2>
          </div>
          <h3 className="text-2xl sm:text-3xl font-medium text-[#2D151F] tracking-tight">
            100% Client-Side Sandbox: Zero server uploads, zero latency.
          </h3>
          <p className="text-base sm:text-lg text-[#2D151F]/80 leading-relaxed">
            Webzio Technology built ZioTools from the ground up using <strong>Next.js 16 (Turbopack), React 19, and modern Web APIs</strong>. Every operation—from JSON formatting and regex testing to in-browser PDF manipulation via WebAssembly—runs strictly on the user’s local CPU. No data ever leaves the browser, providing unconditional privacy and zero transmission latency.
          </p>
        </section>

        {/* Key Platform Capabilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">01 // BROWSER UTILITIES</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">97+ High-Precision Tools</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Curated modules for JSON formatting, SQL prettifying, UUID generation, Base64 encoding, hash calculation, Markdown preview, and financial calculators.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">02 // PROGRESSIVE WEB APP</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Offline PWA Capability</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Equipped with a custom Service Worker architecture, ZioTools installs natively on desktop or mobile and functions flawlessly with zero internet connectivity.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">03 // PRIVACY ARCHITECTURE</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Zero Data Ingestion</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              No remote database storage for processed user content. Everything executes in client memory, making it compliant with enterprise privacy and confidentiality guidelines.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">04 // LIGHTNING PERFORMANCE</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Sub-10ms Tool Execution</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Eliminating server roundtrips reduced latency from hundreds of milliseconds to under 10ms for complex tokenization and formatting operations.
            </p>
          </div>
        </section>

        {/* Live Link & Attribution CTA */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#2D151F] text-[#FAF8F3] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">
              EXPERIENCE THE PLATFORM
            </span>
            <h4 className="text-2xl font-normal text-[#FAF8F3]">Use ZioTools Online</h4>
            <p className="text-sm text-[#FAF8F3]/70 max-w-md">
              Access all 97+ free, privacy-first developer tools directly on the official subdomain.
            </p>
          </div>
          <a
            href="https://ziotools.webziotech.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F4F3DC] text-[#2D151F] px-6 py-3.5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#FFFFFF] transition-colors shrink-0"
          >
            <span>LAUNCH ZIOTOOLS</span>
            <span>↗</span>
          </a>
        </section>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between pt-8 border-t border-[#2D151F]/10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F] hover:text-[#C0714A] transition-colors"
          >
            <span>←</span>
            <span>All Projects &amp; Platforms</span>
          </Link>
          <Link
            href="/work/syncmie"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F] hover:text-[#C0714A] transition-colors"
          >
            <span>Next Platform: SyncMie</span>
            <span>→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
