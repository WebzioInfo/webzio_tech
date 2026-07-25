"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function EditorialEndingFooter() {
  return (
    <footer className="relative w-full bg-[#FFFFFF] text-[#111111] border-t border-[#111111]/10">
      {/* Ending Statement & Understated CTA Button */}
      <div className="max-w-7xl mx-auto py-32 sm:py-48 px-6 sm:px-12 md:px-16 flex flex-col items-start justify-center gap-10">
        <span className="font-mono text-xs text-[#555555] uppercase tracking-[0.3em]">
          [ SECTION 10 — INVITATION ]
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-inter text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#111111] max-w-4xl leading-[1.05]"
        >
          Let&apos;s create something meaningful.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-4 border border-[#111111] px-8 py-4 text-xs font-mono uppercase tracking-widest text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-[#FFFFFF]"
          >
            <span>Initiate Partnership</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>

      {/* Minimal Architectural Footer Links */}
      <div className="border-t border-[#111111]/10 py-12 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-widest text-[#555555]">
        <div className="flex items-center gap-6">
          <span className="font-bold text-[#111111]">WEBZIO INT.</span>
          <span>© {new Date().getFullYear()} STUDIO</span>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/work" className="hover:text-[#111111] transition-colors">Works</Link>
          <Link href="/services" className="hover:text-[#111111] transition-colors">Services</Link>
          <Link href="/#journal" className="hover:text-[#111111] transition-colors">Journal</Link>
          <Link href="/#contact" className="hover:text-[#111111] transition-colors">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
