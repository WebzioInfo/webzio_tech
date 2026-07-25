"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "kenby",
    num: "01",
    title: "Kenby Manufacturing ERP",
    category: "ERP ARCHITECTURE",
    image: "/ernad-showcase.png",
  },
  {
    id: "billaura",
    num: "02",
    title: "BillAura Accounting Suite",
    category: "FINANCIAL TELEMETRY",
    image: "/billaura-accounting.png",
  },
  {
    id: "aquora",
    num: "03",
    title: "Aquora Water Industry Platform",
    category: "BEVERAGE ENTERPRISE",
    image: "/aquora-erp.png",
  },
];

export default function GalleryProjectShowcase() {
  return (
    <section className="relative w-full bg-[#FFFFFF] text-[#2D151F] py-24 sm:py-36 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#2D151F]/60 font-semibold bg-[#2D151F]/5 px-3 py-1 rounded-full border border-[#2D151F]/10 self-start">
            EXHIBITION GALLERY
          </span>
          <h2 className="font-display-hero text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D151F] tracking-tight">
            Selected Architectural Deliverables
          </h2>
        </div>

        {/* Gallery Stack with Large Images & Micro Labels */}
        <div className="space-y-20">
          {PROJECTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col gap-6"
            >
              <div className="relative aspect-[16/9] w-full rounded-[28px] overflow-hidden bg-[#2D151F] border border-[#2D151F]/10 shadow-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/80 via-transparent to-transparent" />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <span className="font-label-mono text-xs font-bold text-[#C0714A]">
                    {item.num}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2D151F]/30" />
                  <h3 className="font-display-hero text-xl font-bold text-[#2D151F]">
                    {item.title}
                  </h3>
                </div>

                <span className="font-label-mono text-[10px] uppercase tracking-widest text-[#2D151F]/60 hidden sm:inline">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
