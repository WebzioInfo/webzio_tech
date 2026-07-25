"use client";

import React from "react";
import { motion } from "framer-motion";

interface TechItem {
  name: string;
  category: string;
}

const TECH_ITEMS: TechItem[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Node.js", category: "Runtime" },
  { name: "NestJS", category: "Backend" },
  { name: ".NET", category: "Enterprise" },
  { name: "Python", category: "AI & ML" },
  { name: "FastAPI", category: "Async APIs" },
  { name: "Django", category: "Web Framework" },
  { name: "Flutter", category: "Mobile" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "NoSQL DB" },
  { name: "Supabase", category: "BaaS & Vectors" },
  { name: "Redis", category: "Cache" },
  { name: "AWS", category: "Cloud Infra" },
  { name: "Vercel", category: "Edge CDN" },
  { name: "AI Agents", category: "Intelligence" },
  { name: "Machine Learning", category: "Data Science" },
];

export default function TechStackGrid() {
  return (
    <section className="relative w-full max-w-7xl mx-auto py-24 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10">
      {/* Section Header */}
      <div className="mb-16">
        <span className="font-inter text-xs font-semibold tracking-[0.3em] uppercase text-[#F4F3DC]/50 block mb-3">
          ENGINEERING ARSENAL
        </span>
        <h2 className="font-inter text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F4F3DC] tracking-tight">
          Technologies We Master
        </h2>
      </div>

      {/* Monochrome Premium Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {TECH_ITEMS.map((tech, idx) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
            className="group relative p-5 rounded-xl bg-[#F4F3DC]/[0.02] border border-[#F4F3DC]/10 hover:border-[#F4F3DC]/30 hover:bg-[#F4F3DC]/[0.06] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F3DC]/40 group-hover:bg-[#F4F3DC] transition-colors" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#F4F3DC]/40 group-hover:text-[#F4F3DC]/80">
                {tech.category}
              </span>
            </div>

            <h3 className="font-inter text-sm font-bold text-[#F4F3DC] group-hover:translate-x-0.5 transition-transform">
              {tech.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
