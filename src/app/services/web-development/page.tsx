"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function WebDevelopmentServicePage() {
  const capabilities = [
    {
      title: "High-Converting Business Websites",
      desc: "Fast, responsive web experiences crafted to establish immediate brand trust, capture leads, and convert visitors into long-term clients.",
    },
    {
      title: "Custom Web Applications",
      desc: "Dynamic, state-driven web applications and interactive client portals built with React, Next.js, and TypeScript.",
    },
    {
      title: "E-Commerce & Digital Storefronts",
      desc: "Lightning-fast online stores with friction-free checkout flows, real-time inventory synchronization, and secure payment integrations.",
    },
    {
      title: "Headless CMS & Content Architecture",
      desc: "Empower your editorial and marketing teams to publish and update content easily without breaking design systems or performance.",
    },
    {
      title: "Technical SEO & Core Web Vitals",
      desc: "Sub-100ms response times, zero layout shift (CLS), structured Schema.org microdata, and search engine discoverability built into the core code.",
    },
    {
      title: "Progressive Web Apps (PWAs)",
      desc: "Installable, offline-capable web applications that look and feel like native mobile apps across iOS and Android browsers.",
    },
  ];

  const techStack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Vercel", "AWS"];

  const relatedCaseStudies = [
    {
      title: "SyncMie 3D Web Studio",
      client: "SyncMie Networking",
      industry: "Interactive WebGL Platform",
      result: "1-Tap Digital Networking",
      href: "/work/syncmie",
    },
    {
      title: "Adotzee Online Admissions",
      client: "Adotzee Education",
      industry: "Higher Education Portal",
      result: "120,000+ Student Applications",
      href: "/work/adotzee",
    },
    {
      title: "Ramzi Online Storefront",
      client: "Ramzi Green Living",
      industry: "Sustainable E-Commerce",
      result: "Instant 60ms Load Times",
      href: "/work/ramzi-green",
    },
    {
      title: "Tidymimo B2B Portal",
      client: "Tidymimo Hygiene Co.",
      industry: "Wholesale Procurement",
      result: "12M+ Units Dispatched",
      href: "/work/tidymimo",
    },
  ];

  const faqs = [
    {
      q: "What technologies does Webzio use for web development?",
      a: "We engineer web applications and websites using Next.js, React, TypeScript, Tailwind CSS, Node.js, and modern cloud deployment infrastructures like AWS and Vercel for maximum speed and security.",
    },
    {
      q: "Does Webzio build custom web applications as well as standard websites?",
      a: "Yes. From bespoke corporate web experiences to complex multi-user web portals, booking engines, and internal operational dashboards, we engineer custom solutions tailored to your business model.",
    },
    {
      q: "Is SEO and mobile responsiveness included?",
      a: "Every web project we build is mobile-first, passes Google's Core Web Vitals with flying colors, and includes valid Schema.org structured data, semantic headings, and clean canonical routing.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      <InternalNavbar active="services" />

      {/* ─── HERO SECTION ─── */}
      <header className="relative w-full pt-36 sm:pt-48 pb-16 sm:pb-24 px-margin-mobile md:px-margin-desktop bg-[#F4F3DC]">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2D151F]/60">
              SERVICE // WEB DEVELOPMENT
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            High-Performance <br />
            <span className="font-medium text-[#C0714A]">Web Applications &amp; Websites.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            We build fast, responsive, and search-optimized web applications designed to establish immediate trust, deliver frictionless user journeys, and scale with your company.
          </motion.p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-7 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              <span>Start Your Web Project</span>
              <span>→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-[#2D151F]/20 text-[#2D151F] px-6 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-medium hover:bg-[#2D151F]/5 transition-colors"
            >
              <span>All Services</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ─── CAPABILITIES GRID ─── */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              WHAT WE DELIVER
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-[#2D151F] tracking-tight">
              Engineered for speed, conversion, and structural integrity.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 flex flex-col gap-3 hover:border-[#C0714A] transition-colors"
              >
                <span className="font-mono text-xs text-[#C0714A] font-bold">0{idx + 1}</span>
                <h3 className="font-sans text-lg font-medium text-[#2D151F] tracking-tight">{cap.title}</h3>
                <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed font-normal">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TECH STACK PILLS ─── */}
      <section className="w-full py-16 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-t border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-wider text-[#C0714A] font-semibold block mb-1">
              TECHNOLOGIES WE USE
            </span>
            <span className="font-sans text-xl font-medium text-[#2D151F]">Modern Production Stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-full bg-[#F4F3DC] border border-[#2D151F]/15 font-mono text-xs font-semibold text-[#2D151F]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RELATED CASE STUDIES ─── */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              PROVEN RESULTS
            </span>
            <h2 className="font-sans text-3xl font-medium text-[#2D151F] tracking-tight">
              Related Web Development Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCaseStudies.map((project, idx) => (
              <Link
                key={idx}
                href={project.href}
                className="group p-6 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 hover:border-[#2D151F] transition-all flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
                    {project.client}
                  </span>
                  <h3 className="font-sans text-xl font-medium text-[#2D151F] group-hover:text-[#C0714A] transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-sans text-xs text-[#2D151F]/60">{project.industry}</span>
                </div>
                <div className="pt-3 border-t border-[#2D151F]/10 flex items-center justify-between text-xs font-semibold text-[#2D151F]">
                  <span>{project.result}</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FREQUENTLY ASKED QUESTIONS ─── */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-sans text-3xl font-medium text-[#2D151F] tracking-tight">
              Common questions about our web development services
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 flex flex-col gap-2">
                <h3 className="font-sans text-lg font-medium text-[#2D151F]">{faq.q}</h3>
                <p className="font-sans text-sm text-[#2D151F]/80 leading-relaxed font-normal">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RELATED SERVICES CROSS-LINKING ─── */}
      <section className="w-full py-16 px-margin-mobile md:px-margin-desktop bg-[#FAF8F3] border-t border-[#2D151F]/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#2D151F]/10 pb-3">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              EXPLORE RELATED PRACTICES
            </span>
            <Link href="/services" className="font-mono text-xs text-[#2D151F]/60 hover:text-[#C0714A]">
              All Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/services/software-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Custom Software Development</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Bespoke enterprise software, APIs & backends.</span>
            </Link>
            <Link href="/services/saas-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">SaaS Platform Development</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Multi-tenant architectures & cloud platforms.</span>
            </Link>
            <Link href="/services/cloud-deployment" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Cloud Deployment & DevOps</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Automated CI/CD pipelines & AWS hosting.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA FOOTER ─── */}
      <section className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] text-center border-t border-[#2D151F]">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF8F3]">
            Ready to build a web platform <br />
            <span className="text-[#C0714A] font-medium">that stands out?</span>
          </h2>
          <p className="font-sans text-base text-[#FAF8F3]/75 max-w-xl font-normal leading-relaxed">
            Tell us about your company and what you&apos;re looking to achieve. We&apos;ll help you engineer the right digital solution.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-colors"
          >
            <span>START A CONVERSATION</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* ─── MINIMAL FOOTER ─── */}
      <footer className="w-full py-12 px-margin-mobile md:px-margin-desktop bg-[#FFFFFF] border-t border-[#2D151F]/10 font-sans text-xs text-[#2D151F]/55">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-[#2D151F] tracking-wider">WEBZIO TECHNOLOGY</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/work" className="hover:text-[#2D151F]">Work</Link>
            <Link href="/about" className="hover:text-[#2D151F]">About</Link>
            <Link href="/services" className="text-[#2D151F] font-semibold">Services</Link>
            <Link href="/contact" className="hover:text-[#2D151F]">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
