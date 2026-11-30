"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export interface VentureItem {
  id: string;
  name: string;
  role: string;
  category: string;
  desc: string;
  url: string;
  displayUrl: string;
  logo: string;
  logoBg: string;
  badgeColor?: string;
}

export const VENTURES: VentureItem[] = [
  {
    id: "webzio",
    name: "Webzio Technology",
    role: "Founder & CEO",
    category: "Digital Product Engineering",
    desc: "A digital product engineering and software development company focused on building technology solutions, digital products, and business applications.",
    url: "https://www.webziotech.in/",
    displayUrl: "webziotech.in",
    logo: "/webzio-logo.png",
    logoBg: "bg-[#2D151F]",
  },
  {
    id: "syncmie",
    name: "Syncmie",
    role: "Founder",
    category: "Smart NFC & Digital Networking",
    desc: "An NFC product and digital business engagement platform combining physical contactless cards with cloud profile management.",
    url: "https://syncmie.webziotech.in/",
    displayUrl: "syncmie.webziotech.in",
    logo: "/images/ventures/syncmie.jpg",
    logoBg: "bg-[#FFFFFF]",
  },
  {
    id: "taptch",
    name: "Taptch",
    role: "Founder",
    category: "Premium NFC Brand",
    desc: "A premium NFC business and personal card brand, combining physical cards with digital identity experiences.",
    url: "https://www.taptch.com/",
    displayUrl: "taptch.com",
    logo: "/images/ventures/taptch.png",
    logoBg: "bg-[#0F0F11]",
  },
  {
    id: "edrops",
    name: "Edrops",
    role: "CTO",
    category: "Water Logistics & Delivery",
    desc: "A technology-driven water delivery platform streamlining on-demand order dispatch and regional distribution.",
    url: "https://www.edrops.in/",
    displayUrl: "edrops.in",
    logo: "/images/ventures/edrops.png",
    logoBg: "bg-[#FFFFFF]",
  },
  {
    id: "biodrops",
    name: "BioDrops",
    role: "CTO",
    category: "Industrial Water Operations",
    desc: "Technology and digital operations associated with the BioDrops water brand, overseeing operational telemetry and digital systems.",
    url: "https://www.biodropsindia.com/",
    displayUrl: "biodropsindia.com",
    logo: "/images/ventures/biodrops.jpg",
    logoBg: "bg-[#FFFFFF]",
  },
];

interface VenturesLeadershipProps {
  theme?: "dark" | "light";
  showEyebrow?: boolean;
}

export default function VenturesLeadership({
  theme = "dark",
  showEyebrow = true,
}: VenturesLeadershipProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`py-20 md:py-28 px-margin-mobile md:px-margin-desktop transition-colors ${
        isDark
          ? "bg-[#2D151F] text-[#FAF8F3] border-t border-b border-[#FAF8F3]/10"
          : "bg-[#FAF8F3] text-[#2D151F] border-t border-b border-[#2D151F]/10"
      }`}
      aria-label="Ventures & Leadership"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-14">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-current/10">
          <div className="flex flex-col gap-3">
            {showEyebrow && (
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
                  EXECUTIVE ROLES &amp; GOVERNANCE
                </span>
              </div>
            )}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight">
              Ventures &amp; <span className="text-[#C0714A] font-medium">Leadership</span>
            </h2>
          </div>

          <p
            className={`text-sm sm:text-base max-w-lg leading-relaxed ${
              isDark ? "text-[#FAF8F3]/75" : "text-[#2D151F]/75"
            }`}
          >
            Verified entrepreneurial and executive leadership positions held by Mohammed Sanoof across digital product engineering, smart hardware, and logistics technology.
          </p>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {VENTURES.map((venture, index) => {
            const isWebzio = venture.id === "webzio";
            return (
              <motion.article
                key={venture.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group relative rounded-2xl p-7 flex flex-col justify-between gap-6 transition-all duration-300 border ${
                  isDark
                    ? "bg-[#251119] border-white/10 hover:border-[#C0714A]/60 hover:bg-[#2e1520] hover:shadow-xl hover:shadow-black/30"
                    : "bg-[#FFFFFF] border-[#2D151F]/10 hover:border-[#C0714A]/60 hover:shadow-xl hover:shadow-[#2D151F]/5"
                } hover:-translate-y-1`}
              >
                {/* Top Row: Logo Container & Role Pill */}
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex items-center justify-center p-2.5 border shadow-inner shrink-0 ${
                      venture.logoBg
                    } ${
                      isDark ? "border-white/15" : "border-[#2D151F]/10"
                    }`}
                  >
                    <Image
                      src={venture.logo}
                      alt={`${venture.name} logo`}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                      sizes="64px"
                    />
                  </div>

                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <span className="font-mono text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-[#C0714A]/15 text-[#C0714A] border border-[#C0714A]/30">
                      {venture.role}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isDark ? "text-white/45" : "text-[#2D151F]/50"
                      }`}
                    >
                      {venture.category}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                    {venture.name}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? "text-[#FAF8F3]/75" : "text-[#2D151F]/75"
                    }`}
                  >
                    {venture.desc}
                  </p>
                </div>

                {/* Action Link Footer */}
                <div
                  className={`pt-4 border-t flex items-center justify-between ${
                    isDark ? "border-white/10" : "border-[#2D151F]/10"
                  }`}
                >
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-[#C0714A] hover:underline group-hover:text-[#C0714A]"
                    title={`Visit ${venture.name} official website (${venture.displayUrl})`}
                  >
                    <span>Visit Platform</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>

                  <span
                    className={`font-mono text-[11px] ${
                      isDark ? "text-white/40" : "text-[#2D151F]/45"
                    }`}
                  >
                    {venture.displayUrl}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
