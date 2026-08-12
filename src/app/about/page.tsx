import React from "react";
import type { Metadata } from "next";
import InternalNavbar from "@/components/InternalNavbar";
import DocHero from "@/components/about/DocHero";
import DocPhilosophy from "@/components/about/DocPhilosophy";
import DocPrinciples from "@/components/about/DocPrinciples";
import DocServices from "@/components/about/DocServices";
import DocMetrics from "@/components/about/DocMetrics";
import DocClosing from "@/components/about/DocClosing";

export const metadata: Metadata = {
  title: "About Webzio | Digital Product Engineering Studio",
  description:
    "Webzio International is a digital product engineering studio building high-performance web applications, scalable cloud platforms, and intelligent software.",
  openGraph: {
    title: "About Webzio | Digital Product Engineering Studio",
    description: "Engineering digital products with clarity and purpose. We build software that quietly speaks for itself.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-inter overflow-x-hidden">
      {/* Dynamic Island Floating Pill Navigation */}
      <InternalNavbar active="about" />

      {/* 6 Clean Design-System Compliant Editorial Sections */}
      <main>
        {/* Section 01 — Studio Statement */}
        <DocHero />

        {/* Section 02 — Philosophy */}
        <DocPhilosophy />

        {/* Section 03 — Principles */}
        <DocPrinciples />

        {/* Section 04 — Capabilities */}
        <DocServices />

        {/* Section 05 — Metrics */}
        <DocMetrics />

        {/* Section 06 — Closing Statement & Footer */}
        <DocClosing />
      </main>
    </div>
  );
}
