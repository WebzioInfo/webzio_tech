"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import logoImg from "../../../public/webzio-logo.png";

export default function QuietFooterCTA() {
  return (
    <footer className="relative w-full bg-[#FFFFFF] text-[#2D151F] pt-24 sm:pt-36">
      {/* Footer CTA Statement & Webzio Signature Button */}
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pb-24 sm:pb-36 flex flex-col items-center text-center gap-8 border-b border-[#2D151F]/10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display-hero text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#2D151F] tracking-tight max-w-3xl leading-tight"
        >
          Let&apos;s build something remarkable.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#FAF8F3] border-2 border-[#2D151F] px-8 py-3.5 rounded-full font-label-mono text-[13px] tracking-wide uppercase font-bold transition-all duration-300 hover:bg-[#8B4D62] hover:border-[#8B4D62] shadow-xl active:scale-95"
          >
            <span>Start A Project</span>
            <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Webzio Signature Footer Bar */}
      <div className="max-w-7xl mx-auto py-12 px-margin-mobile md:px-margin-desktop flex flex-col sm:flex-row items-center justify-between gap-6 font-label-mono text-xs text-[#2D151F]/60">
        <div className="flex items-center gap-4">
          <Link href="/" className="inline-block">
            <Image
              src={logoImg}
              alt="Webzio Studio"
              width={100}
              height={26}
              className="h-6 w-auto object-contain"
            />
          </Link>
          <span>© {new Date().getFullYear()} WEBZIO INT.</span>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/work" className="hover:text-[#2D151F] transition-colors">Work</Link>
          <Link href="/about" className="text-[#2D151F] font-bold">About</Link>
          <Link href="/services" className="hover:text-[#2D151F] transition-colors">Services</Link>
          <Link href="/#contact" className="hover:text-[#2D151F] transition-colors">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
