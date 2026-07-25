"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function EditorialFullImage() {
  return (
    <section className="relative w-full bg-[#FFFFFF] py-12 px-6 sm:px-12 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-[70vh] sm:h-[82vh] max-w-7xl mx-auto rounded-none overflow-hidden bg-[#F5F5F5] grayscale hover:grayscale-0 transition-all duration-1000 border border-[#111111]/10"
      >
        <Image
          src="/keyboard-studio.png"
          alt="Webzio Creative Studio Sanctuary"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Micro Caption */}
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 bg-[#FFFFFF]/90 backdrop-blur-md px-4 py-2 border border-[#111111]/10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#111111]">
            FIG. 01 — THE ANATOMY OF CRAFT & ARCHITECTURE
          </p>
        </div>
      </motion.div>
    </section>
  );
}
