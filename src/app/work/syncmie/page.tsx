"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function SyncMieCaseStudyPage() {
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
              SMART PRODUCT // SYNCMIE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            SyncMie Smart NFC &amp; <br />
            <span className="font-medium text-[#C0714A]">Contactless Networking.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            How Webzio engineered SyncMie: a contactless smart NFC business card and digital networking platform with interactive 3D Live Studio preview and production-grade authentication.
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#2D151F]/10">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">PLATFORM</span>
              <span className="text-sm font-medium text-[#2D151F]">SyncMie</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">CATEGORY</span>
              <span className="text-sm font-medium text-[#2D151F]">NFC &amp; Digital Networking</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">TECH STACK</span>
              <span className="text-sm font-medium text-[#2D151F]">NestJS &bull; Three.js &bull; React</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">KEY OUTCOME</span>
              <span className="text-sm font-semibold text-[#C0714A]">1-Tap Instant Share</span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── SHOWCASE IMAGE ─── */}
      <section className="w-full px-margin-mobile md:px-margin-desktop pb-16 sm:pb-24">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-[#2D151F]/15 shadow-2xl relative bg-[#0B1220] aspect-[16/9] flex items-center justify-center p-8">
          <div className="relative w-full max-w-md h-72">
            <Image
              src="/images/syncmie-card.png"
              alt="SyncMie Smart NFC Business Card"
              fill
              className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              priority
              sizes="(max-width: 768px) 300px, 450px"
            />
          </div>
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
            The friction and waste of static paper cards.
          </h3>
          <p className="text-base sm:text-lg text-[#2D151F]/80 leading-relaxed">
            Over 88% of traditional paper business cards are discarded within a week of exchange. Whenever an executive updates a contact number, LinkedIn URL, or service offering, thousands of printed cards become instantly obsolete, driving unnecessary recurring printing expenses and friction.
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
            High-precision NFC chips united with a real-time 3D canvas and dynamic cloud backend.
          </h3>
          <p className="text-base sm:text-lg text-[#2D151F]/80 leading-relaxed">
            Webzio architected SyncMie to bridge tangible hardware with dynamic web infrastructure. Each physical card incorporates a high-frequency NTAG chip that triggers the smartphone’s native NFC antenna without requiring the recipient to download an app. Concurrently, the web platform delivers a full 3D card customization engine built with <strong>Three.js</strong> and a robust <strong>NestJS + PostgreSQL</strong> backend.
          </p>
        </section>

        {/* Key Platform Capabilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">01 // CONTACTLESS HARDWARE</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Instant 1-Tap Transmission</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Compatible across modern iOS and Android devices. A subtle tap opens the verified digital contact sheet, portfolio links, and direct dial options.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">02 // 3D WEBGL STUDIO</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Live 3D Design Customizer</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Customers interact with a real-time Three.js 3D card preview, testing laser engraving effects, matte textures, and branding layouts prior to manufacture.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">03 // DYNAMIC PROFILE CLOUD</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Real-Time Profile Updates</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Change numbers, social links, or company roles in the user dashboard at any moment without ever having to replace the physical card.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">04 // ENTERPRISE SECURITY</span>
            <h4 className="text-lg font-semibold text-[#2D151F]">Cryptographic Auth &amp; Rate Limiting</h4>
            <p className="text-sm text-[#2D151F]/75 leading-relaxed">
              Engineered with constant-time HMAC-SHA256 OTP verification, rotated JWT refresh tokens, and strict IP rate-limiting to protect user data.
            </p>
          </div>
        </section>

        {/* Live Link & Attribution CTA */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#2D151F] text-[#FAF8F3] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">
              EXPERIENCE THE PLATFORM
            </span>
            <h4 className="text-2xl font-normal text-[#FAF8F3]">Explore SyncMie</h4>
            <p className="text-sm text-[#FAF8F3]/70 max-w-md">
              Try the 3D Live Studio and order custom contactless NFC cards on the official subdomain.
            </p>
          </div>
          <a
            href="https://syncmie.webziotech.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F4F3DC] text-[#2D151F] px-6 py-3.5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#FFFFFF] transition-colors shrink-0"
          >
            <span>LAUNCH SYNCMIE</span>
            <span>↗</span>
          </a>
        </section>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between pt-8 border-t border-[#2D151F]/10">
          <Link
            href="/work/ziotools"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F] hover:text-[#C0714A] transition-colors"
          >
            <span>←</span>
            <span>Previous: ZioTools</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F] hover:text-[#C0714A] transition-colors"
          >
            <span>All Projects &amp; Platforms</span>
            <span>→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
