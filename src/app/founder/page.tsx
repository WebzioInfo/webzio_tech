"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";
import VenturesLeadership from "@/components/VenturesLeadership";

export default function FounderPage() {
  const verifiedProjects = [
    {
      title: "Aquzio ERP",
      category: "Vertical Enterprise SaaS",
      desc: "Comprehensive ERP and shop-floor manufacturing management suite built specifically for packaged drinking water and 20L bottling operations.",
      href: "/aquzio",
      external: "https://aquzio.webziotech.in/",
      stack: [".NET Core", "Clean Architecture", "PostgreSQL", "React 19"],
    },
    {
      title: "BillAura",
      category: "Financial Technology",
      desc: "High-performance financial invoicing and billing automation engine eliminating reconciliation bottlenecks for commercial enterprises.",
      href: "/work/billaura",
      external: "https://billaura.webziotech.in/",
      stack: ["NestJS", "MySQL", "React 19", "TanStack Table"],
    },
    {
      title: "ZioTools",
      category: "Web Utilities Suite",
      desc: "Privacy-first suite of 97+ online utilities running 100% in the client browser with zero server data collection or tracking.",
      href: "/work/ziotools",
      external: "https://ziotools.webziotech.in/",
      stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "PWA"],
    },
    {
      title: "SyncMie",
      category: "Smart Hardware & Networking",
      desc: "Smart contactless NFC business cards with an interactive 3D Live Design Studio for seamless profile and review sharing.",
      href: "/work/syncmie",
      external: "https://syncmie.webziotech.in/",
      stack: ["NestJS", "PostgreSQL", "Three.js", "React 18"],
    },
  ];

  const technicalCompetencies = [
    {
      category: "Backend & Systems",
      skills: ["C#", "ASP.NET Core", ".NET Web API", "Entity Framework Core", "Dapper", "SQL Server", "PostgreSQL", "Microservices Architecture"],
    },
    {
      category: "Frontend & Web",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js / 3D Web", "State Management (Zustand / Redux)", "Progressive Web Apps"],
    },
    {
      category: "Engineering Practices",
      skills: ["Domain-Driven Design (DDD)", "Clean Architecture", "RESTful & GraphQL APIs", "Database Optimization", "Docker Containerization", "CI/CD Pipelines"],
    },
  ];

  const socialLinks = [
    { label: "Personal Portfolio", url: "https://sanoof.webziotech.in/", note: "Personal Website" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sanoof", note: "in/sanoof" },
    { label: "Instagram", url: "https://www.instagram.com/bysanoof/", note: "@bysanoof" },
    { label: "GitHub", url: "https://github.com/sanoof11048", note: "sanoof11048" },
    { label: "X / Twitter", url: "https://x.com/ft_Sanoof", note: "@ft_Sanoof" },
    { label: "Dev.to", url: "https://dev.to/sanoof_", note: "sanoof_" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      <InternalNavbar active="founder" />

      {/* ─── HERO SECTION ─── */}
      <header className="relative w-full pt-36 sm:pt-48 pb-16 sm:pb-24 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC] border-b border-[#2D151F]/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
          {/* Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 shrink-0 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#2D151F]/10 bg-[#2D151F]/5"
          >
            <Image
              src="/images/founder/sanoof.jpg"
              alt="Mohammed Sanoof — Entrepreneur, Founder & CEO of Webzio Technology"
              fill
              className="object-cover object-top grayscale contrast-[1.12]"
              priority
              sizes="(max-width: 768px) 320px, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F]/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Bio & Intro */}
          <div className="flex flex-col gap-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 self-center md:self-start bg-[#2D151F]/5 px-3 py-1.5 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/80">
                ENTREPRENEUR &bull; FOUNDER &amp; CEO &bull; TECHNOLOGY LEADER
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans text-[clamp(2.5rem,5vw,4.8rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.05]"
            >
              Mohammed <br />
              <span className="font-medium text-[#C0714A]">Sanoof.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-[#2D151F]/85 font-normal leading-relaxed max-w-2xl"
            >
              An entrepreneur and technology leader passionate about building businesses, developing digital products, and turning ideas into meaningful solutions. With a foundation in software engineering and a strong interest in business, he brings together technical thinking and entrepreneurial vision.
            </motion.p>

            {/* Quick Fact Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2D151F]/10 text-left">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">PRIMARY ROLE</span>
                <span className="text-sm font-medium text-[#2D151F]">Founder &amp; CEO</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">ORGANIZATION</span>
                <span className="text-sm font-medium text-[#2D151F]">Webzio Technology</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">EDUCATION</span>
                <span className="text-sm font-medium text-[#2D151F]">Manipal University</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold block">LOCATION</span>
                <span className="text-sm font-medium text-[#2D151F]">Kerala, India</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href="https://sanoof.webziotech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2D151F] text-[#FAF8F3] px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
              >
                <span>VISIT PERSONAL PORTFOLIO</span>
                <span>↗</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#2D151F]/30 text-[#2D151F] px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider font-semibold hover:bg-[#2D151F]/5 transition-colors"
              >
                <span>GET IN TOUCH</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ─── FOUNDER STORY & PHILOSOPHY ─── */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-b border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
              LEADERSHIP &amp; ENGINEERING VISION
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-normal text-[#2D151F] tracking-tight leading-snug">
            Engineering enduring digital systems from Kerala to global markets.
          </h2>

          <div className="flex flex-col gap-6 text-[#2D151F]/80 text-base sm:text-lg leading-relaxed">
            <p>
              Mohammed Sanoof founded Webzio Technology with a clear technical conviction: modern businesses do not need fragile software stitched together with temporary scripts. They need durable, strictly typed, high-throughput digital systems designed to endure framework shifts and scale seamlessly under real-world operational pressure.
            </p>
            <p>
              With extensive hands-on experience in <strong>.NET Core, C#, ASP.NET Web API, and relational database engineering</strong>, Sanoof has spearheaded the development of proprietary manufacturing ERP solutions, B2B billing automation engines, and privacy-first web utilities that serve thousands of daily users.
            </p>
            <p>
              Under his technical leadership, Webzio operates as an agile digital engineering studio, partnering with manufacturing facilities, educational institutions, financial firms, and innovative startups across India, the United Arab Emirates, and global markets.
            </p>
          </div>
        </div>
      </section>

      {/* ─── VENTURES & LEADERSHIP ─── */}
      <VenturesLeadership theme="light" />

      {/* ─── EDUCATION ─── */}
      <section className="py-14 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-b border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              ACADEMIC PURSUIT
            </span>
            <h3 className="text-2xl font-semibold text-[#2D151F]">Manipal University</h3>
            <p className="text-sm text-[#2D151F]/75">Currently pursuing a degree.</p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D151F]/5 border border-[#2D151F]/10 font-mono text-xs text-[#2D151F]/80">
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span>Active Degree In Progress</span>
          </div>
        </div>
      </section>

      {/* ─── VENTURES & PRODUCTS SPEARHEADED ─── */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC] border-b border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
                PROPRIETARY PLATFORMS &amp; VENTURES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#2D151F] tracking-tight">
              Products engineered within the Webzio ecosystem.
            </h2>
            <p className="text-base text-[#2D151F]/70 max-w-2xl">
              Each platform was architected by Mohammed Sanoof and the Webzio engineering team to solve concrete business challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {verifiedProjects.map((p) => (
              <div
                key={p.title}
                className="bg-[#FAF8F3] p-8 rounded-2xl border border-[#2D151F]/10 flex flex-col justify-between gap-6 hover:border-[#C0714A]/50 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C0714A] font-semibold">
                      {p.category}
                    </span>
                    <a
                      href={p.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#2D151F]/60 hover:text-[#C0714A] flex items-center gap-1"
                    >
                      <span>Live Site</span>
                      <span>↗</span>
                    </a>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#2D151F]">{p.title}</h3>
                  <p className="text-sm text-[#2D151F]/80 leading-relaxed">{p.desc}</p>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-[#2D151F]/10">
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] font-mono bg-[#2D151F]/5 text-[#2D151F]/80 px-2.5 py-1 rounded-md"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#2D151F] hover:text-[#C0714A] transition-colors"
                  >
                    <span>Read Architecture Deep-Dive</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TECHNICAL COMPETENCIES ─── */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-b border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
                TECHNICAL PROFICIENCY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#2D151F] tracking-tight">
              Core architectural and technology stack.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {technicalCompetencies.map((tech) => (
              <div
                key={tech.category}
                className="bg-[#F4F3DC] p-6 rounded-2xl border border-[#2D151F]/10 flex flex-col gap-4"
              >
                <h3 className="text-lg font-semibold text-[#2D151F] font-sans border-b border-[#2D151F]/10 pb-3">
                  {tech.category}
                </h3>
                <ul className="flex flex-col gap-2">
                  {tech.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-[#2D151F]/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C0714A]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VERIFIED PUBLIC PROFILES ─── */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3]">
        <div className="max-w-4xl mx-auto flex flex-col gap-10 text-center items-center">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              VERIFIED IDENTITIES &amp; PROFILES
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-normal text-[#FAF8F3] tracking-tight">
            Connect directly with Mohammed Sanoof.
          </h2>

          <p className="text-sm sm:text-base text-[#FAF8F3]/70 max-w-xl">
            Official public profiles and verified professional channels across the web.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full text-left pt-4">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#C0714A] transition-all flex flex-col gap-1 group"
              >
                <span className="text-xs font-mono uppercase tracking-wider text-[#C0714A] font-semibold flex items-center justify-between">
                  <span>{s.label}</span>
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </span>
                <span className="text-sm font-medium text-[#FAF8F3] truncate">{s.note}</span>
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#FAF8F3]/60">
            <span>Engineering &amp; Systems Architecture</span>
            <Link href="/work" className="hover:text-[#C0714A] underline transition-colors">
              Explore Webzio Portfolio →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
