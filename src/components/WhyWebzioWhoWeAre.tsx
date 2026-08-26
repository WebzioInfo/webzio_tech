"use client";

import React from "react";
import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   WHY WEBZIO & WHO WE ARE — BRAND ORIGIN & BENEFIT MATRIX
   
   Design Philosophy: Swiss Editorial Minimalism, Warm Cream (#F4F3DC) 
   and Deep Maroon (#2D151F) with Terracotta accents (#C0714A).
   
   Structure:
   1. Intro: "Build for Everyone" + "Your vision, our code."
   2. 4 Benefit Cards: Budget-Friendly, Fast Delivery, Custom-Built, Mobile-First.
   3. Who We Are: Origin story from Kerala + Climax quote.
   ───────────────────────────────────────────────────────────── */

interface BenefitCardData {
  number: string;
  title: string;
  description: string;
  badge: string;
  icon: React.ReactNode;
}

const BENEFIT_CARDS: BenefitCardData[] = [
  {
    number: "01",
    title: "Budget-Friendly",
    description: "High-quality results without heavy costs.",
    badge: "ACCESSIBLE",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Fast Delivery",
    description: "We deliver working websites in days, not weeks.",
    badge: "RAPID ITERATION",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Custom-Built",
    description: "Everything is tailored — no copy-paste templates.",
    badge: "BESPOKE CODE",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Mobile-First",
    description: "Every design works flawlessly on all screen sizes.",
    badge: "RESPONSIVE",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
      </svg>
    ),
  },
];

export default function WhyWebzioWhoWeAre() {
  return (
    <section
      id="why-webzio"
      className="relative w-full bg-[#F4F3DC] text-[#2D151F] py-20 sm:py-28 md:py-36 px-margin-mobile md:px-margin-desktop overflow-hidden border-b border-[#2D151F]/15 select-none"
    >
      {/* ─── Architectural Micro-Grid Texture & Subtle Noise ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #2D151F 1px, transparent 1px),
            linear-gradient(to bottom, #2D151F 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-20 sm:gap-24 md:gap-32">
        {/* ─────────────────────────────────────────────────────────────
            1. INTRO / HERO EDITORIAL HEADLINE
            ───────────────────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-2.5 font-label-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C0714A] font-semibold mb-5 sm:mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
            <span>FOR EVERY BUILDER</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-semibold text-[#2D151F] tracking-tight leading-[1.05] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Build for <span className="italic font-serif font-normal">Everyone</span>
          </motion.h2>

          {/* Supporting Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-6 sm:mt-8 font-body-lg text-base sm:text-lg md:text-xl text-[#2D151F]/80 max-w-2xl leading-relaxed font-normal"
          >
            Whether you&apos;re a student, a startup, a local store, or a school — we have a digital solution for you.
          </motion.p>

          {/* Emphasized Subtle Distinctive Statement */}

        </div>

        {/* ─────────────────────────────────────────────────────────────
            2. WHY WEBZIO — 4-CARD REFINED BENEFIT GRID
            ───────────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6">
          {/* Section Sub-bar */}
          <div className="flex items-center justify-between border-b border-[#2D151F]/15 pb-4 font-label-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#2D151F]/60 font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-[#C0714A]">✦</span>
              <span>WHY WEBZIO</span>
            </div>
            <span>[ 04 CORE ADVANTAGES ]</span>
          </div>

          {/* Responsive 4-Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {BENEFIT_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative p-6 sm:p-7 rounded-2xl bg-white/70 hover:bg-white border border-[#2D151F]/15 hover:border-[#2D151F]/40 transition-all duration-300 flex flex-col justify-between h-[230px] sm:h-[260px] md:h-[280px] shadow-sm hover:shadow-xl hover:-translate-y-1"
              >
                {/* Card Top: Number & Icon */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#2D151F]/[0.05] group-hover:bg-[#2D151F] text-[#2D151F] group-hover:text-[#F4F3DC] transition-all duration-300 flex items-center justify-center">
                    {card.icon}
                  </div>

                  <span className="font-label-mono text-xs font-bold tracking-wider text-[#2D151F]/40 group-hover:text-[#C0714A] transition-colors">
                    {card.number}
                  </span>
                </div>

                {/* Card Bottom: Title, Description & Badge */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-inter text-lg sm:text-xl font-bold text-[#2D151F] tracking-tight group-hover:text-[#2D151F] transition-colors">
                      {card.title}
                    </h3>
                  </div>

                  <p className="font-inter text-xs sm:text-sm text-[#2D151F]/70 leading-relaxed font-normal">
                    {card.description}
                  </p>

                  <div className="pt-2">
                    <span className="inline-block font-label-mono text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-[#2D151F]/[0.06] text-[#2D151F]/70">
                      {card.badge}
                    </span>
                  </div>
                </div>

                {/* Subtle Hover Border Glow */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#C0714A]/30 pointer-events-none transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. WHO WE ARE — EDITORIAL STORYTELLING & EMOTIONAL CLIMAX
            ───────────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {/* Top Divider with Section Header */}
          <div className="flex items-center justify-between border-b border-[#2D151F]/15 pb-4 font-label-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#2D151F]/60 font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-[#C0714A]">✦</span>
              <span>OUR STORY &amp; ETHOS</span>
            </div>
            <span>[ KERALA ➔ GLOBAL ]</span>
          </div>

          {/* Split Editorial Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading & Vision Statement */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col gap-4 sm:gap-6"
            >
              <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-semibold">
                WHO WE ARE
              </span>

              <h3
                className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#2D151F] tracking-tight leading-[1.1]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                A small team with <br />
                <span className="text-outline-maroon italic font-serif font-normal">big vision.</span>
              </h3>

              <div className="w-16 h-0.5 bg-[#C0714A] my-2" />

              <p className="font-label-mono text-xs text-[#2D151F]/60 leading-relaxed uppercase tracking-wider">
                ORIGIN: KERALA, INDIA <br />
                MISSION: DEMOCRATIZING DIGITAL EXCELLENCE
              </p>
            </motion.div>

            {/* Right Column: Narrative Story Paragraphs */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 flex flex-col gap-6 sm:gap-8 font-inter text-base sm:text-lg text-[#2D151F]/85 leading-relaxed font-normal"
            >
              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#2D151F]/20 hover:border-[#C0714A] transition-colors duration-300">
                <p>
                  Webzio was started by two passionate developers from Kerala with a shared goal — to make high-quality digital products accessible to everyone.
                </p>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#2D151F]/20 hover:border-[#C0714A] transition-colors duration-300">
                <p>
                  We noticed that small businesses, students, and everyday people needed websites and apps but were blocked by high costs and lack of technical knowledge.
                </p>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l-2 border-[#2D151F]/20 hover:border-[#C0714A] transition-colors duration-300">
                <p>
                  So we created Webzio — where creativity meets code, affordability meets functionality, and every project gets the personal care it deserves.
                </p>
              </div>
            </motion.div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              4. HIGHLIGHTED EMOTIONAL CLIMAX STATEMENT CARD
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 sm:mt-6 overflow-hidden rounded-2xl sm:rounded-3xl bg-[#2D151F] text-[#F4F3DC] p-8 sm:p-12 md:p-16 border border-[#2D151F] shadow-2xl"
          >
            {/* Background Ambient Radiance */}
            <div
              className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C0714A]/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#8B4D62]/30 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Subtle Grid overlay inside highlight card */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.05]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #F4F3DC 1px, transparent 1px),
                  linear-gradient(to bottom, #F4F3DC 1px, transparent 1px)
                `,
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-6 sm:gap-8">
              {/* Quotation Mark / Spark Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#C0714A]/20 border border-[#C0714A]/40 flex items-center justify-center text-[#C0714A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6 sm:w-7 sm:h-7"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Climax Statement */}
              <blockquote className="font-inter text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold text-[#F4F3DC] tracking-tight leading-[1.2]">
                &ldquo;We don&apos;t just build websites. <br className="hidden sm:inline" />
                <span className="text-[#C0714A] underline decoration-2 underline-offset-8">
                  We help people build futures.
                </span>
                &rdquo;
              </blockquote>

              {/* Attribution / Origin Tag */}
              <div className="flex items-center gap-3 pt-2 font-label-mono text-xs uppercase tracking-[0.2em] text-[#F4F3DC]/70">
                <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                <span>THE WEBZIO PLEDGE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
