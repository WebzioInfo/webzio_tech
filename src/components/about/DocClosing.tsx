"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import logoImg from "../../../public/webzio-logo.png";

export default function DocClosing() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] pt-16 pb-12 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-12">
        
        {/* Centered Closing Statement */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D151F] leading-tight max-w-3xl"
        >
          &ldquo;We build software that quietly earns trust.&rdquo;
        </motion.blockquote>

        {/* Understated Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 w-full"
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-6 py-3 rounded-full font-label-mono text-xs tracking-wider uppercase font-bold transition-all duration-300 hover:bg-[#C0714A] active:scale-95 shadow-md"
          >
            <span>Start A Project</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

        {/* Minimal Footer Bar */}
        <div className="w-full pt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#2D151F]/10 font-label-mono text-xs text-[#2D151F]/60">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <Image
                src={logoImg}
                alt="Webzio Studio"
                width={90}
                height={24}
                className="h-5 w-auto object-contain"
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

      </div>
    </section>
  );
}
