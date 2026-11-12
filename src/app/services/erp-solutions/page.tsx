"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function ERPSolutionsServicePage() {
  const capabilities = [
    {
      title: "Real-Time Stock & Warehouse Tracking",
      desc: "Live inventory balances across multiple plant warehouses, raw materials, components, and finished products with automated reorder alerts.",
    },
    {
      title: "Shop Floor & Manufacturing Lines",
      desc: "One-tap tablet and mobile logging for production operators to record batch runs, output counters, wastage, and packaging lines.",
    },
    {
      title: "Distributor & Channel Partner Ledgers",
      desc: "Track product dispatches, returnable asset balances, credit terms, payment receipts, and distributor margins from one clear cockpit.",
    },
    {
      title: "GST-Ready Sales & Tax Invoicing",
      desc: "Generate tax-compliant GST invoices, daily collection receipts, customer payment histories, and automated accounting sync.",
    },
    {
      title: "Quality Assurance & Batch Compliance",
      desc: "Digital laboratory test logs, compliance certificates, TDS/pH logs, and trace batch history from raw input to customer dispatch.",
    },
    {
      title: "Executive Business Insights",
      desc: "End-of-day profit and loss summaries, gross margin analytics, plant utilization metrics, and asset loss prevention alerts.",
    },
  ];

  const techStack = ["Next.js", "NestJS", "PostgreSQL", "Docker", "Python", "Node.js", "AWS"];

  const relatedCaseStudies = [
    {
      title: "Aquzio Water Manufacturing ERP",
      client: "Mineral Manufacturers",
      industry: "Water Bottling ERP",
      result: "Complete Control",
      href: "/aquzio",
    },
    {
      title: "Kenby Operations System",
      client: "Ernad Beverages",
      industry: "Beverage Manufacturing",
      result: "99.9% Order Precision",
      href: "/work/kenby-erp",
    },
    {
      title: "BillAura Financial Engine",
      client: "BillAura Technologies",
      industry: "Enterprise Invoicing",
      result: "300% Faster Cycles",
      href: "/work/billaura",
    },
  ];

  const faqs = [
    {
      q: "Why choose a custom Webzio ERP over standard commercial software like SAP or Odoo?",
      a: "Commercial ERPs are notoriously complex, bloated with hundreds of unused features, and require months of painful staff retraining. Webzio builds lean, tailored ERP systems where every screen matches your exact daily factory workflows.",
    },
    {
      q: "Can non-technical factory workers easily use Webzio ERPs?",
      a: "Yes. We design high-contrast, oversized touch interfaces specifically tested for shop-floor operators, warehouse staff, and delivery drivers with zero training required.",
    },
    {
      q: "How does the ERP handle returnable assets like jars or crates?",
      a: "We build dedicated asset-tracking ledgers that log item movement through Factory → Distributor → Customer → Return, pinpointing exactly who holds unreturned inventory.",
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
              SERVICE // ERP SOLUTIONS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            Custom Enterprise <br />
            <span className="font-medium text-[#C0714A]">ERP &amp; Operations Systems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            Digitize your manufacturing plant, warehouse inventory, distributor network, and daily sales billing into one connected software platform built for complete operational clarity.
          </motion.p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-7 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              <span>Explore ERP Solutions</span>
              <span>→</span>
            </Link>
            <Link
              href="/aquzio"
              className="inline-flex items-center gap-2 border border-[#2D151F]/20 text-[#2D151F] px-6 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-medium hover:bg-[#2D151F]/5 transition-colors"
            >
              <span>See Aquzio ERP Flagship</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ─── CAPABILITIES GRID ─── */}
      <section className="w-full py-20 sm:py-28 px-margin-mobile md:px-margin-desktop border-t border-[#2D151F]/10">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
              ERP MODULES
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-[#2D151F] tracking-tight">
              One platform. Total operational visibility and control.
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
              ENGINEERING FOUNDATION
            </span>
            <span className="font-sans text-xl font-medium text-[#2D151F]">Relational Backend &amp; Touch UIs</span>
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
              PROVEN DEPLOYMENTS
            </span>
            <h2 className="font-sans text-3xl font-medium text-[#2D151F] tracking-tight">
              Case Studies in ERP &amp; Operations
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
              Common questions about our ERP solutions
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
              <span className="font-sans text-xs text-[#2D151F]/70">Tailored business tools, inventory & operational systems.</span>
            </Link>
            <Link href="/services/business-automation" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Business Automation</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Automated invoice, stock & dispatch pipelines.</span>
            </Link>
            <Link href="/services/cloud-deployment" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Cloud Deployment</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Secure, high-availability dedicated cloud infrastructure.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA FOOTER ─── */}
      <section className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] text-center border-t border-[#2D151F]">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF8F3]">
            Stop struggling with disconnected files. <br />
            <span className="text-[#C0714A] font-medium">Unify your plant operations.</span>
          </h2>
          <p className="font-sans text-base text-[#FAF8F3]/75 max-w-xl font-normal leading-relaxed">
            Tell us what your company produces and distributes. We&apos;ll design an ERP system that puts you in complete control.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-colors"
          >
            <span>DISCUSS YOUR ERP NEEDS</span>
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
