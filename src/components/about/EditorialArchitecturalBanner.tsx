"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function EditorialArchitecturalBanner() {
  return (
    <section className="relative w-full bg-[#FFFFFF] py-16 sm:py-24">
      <div className="relative w-full h-[65vh] sm:h-[78vh] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
        <Image
          src="/ramzi-green.png"
          alt="Architectural Spatial Composition"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#FFFFFF]/30 backdrop-blur-[1px]" />

        {/* Floating Single Sentence */}
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-inter text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#111111] max-w-4xl leading-tight bg-[#FFFFFF]/90 backdrop-blur-md px-8 py-6 border border-[#111111]/10 shadow-lg"
          >
            Where technical rigor meets aesthetic obsession.
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
