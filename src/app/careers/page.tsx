"use client";

import React from "react";
import Link from "next/link";
import InternalNavbar from "@/components/InternalNavbar";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      <InternalNavbar active="careers" />

      <main className="max-w-6xl mx-auto pt-28 sm:pt-36 md:pt-44 pb-24 px-6 sm:px-12 flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              CAREERS AT WEBZIO
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-7xl md:text-8xl font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]">
            Build systems that matter.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#2D151F]/75 font-normal leading-relaxed">
            We are always looking for exceptional software engineers, UI/UX designers, and systems architects passionate about craftsmanship and digital products.
          </p>
        </div>

        {/* Roles List */}
        <div className="flex flex-col gap-4 border-t border-[#2D151F]/15 pt-8">
          <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-lg font-medium text-[#2D151F]">Senior Full-Stack Engineer</span>
              <span className="font-mono text-xs text-[#2D151F]/60">TypeScript / Next.js / Node.js / Cloud</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#2D151F] text-[#FAF8F3] px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              Apply Now →
            </Link>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-lg font-medium text-[#2D151F]">UI/UX Product Designer</span>
              <span className="font-mono text-xs text-[#2D151F]/60">Design Systems / Figma / Motion Design</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#2D151F] text-[#FAF8F3] px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              Apply Now →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
