"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function BusinessAutomationServicePage() {
  const capabilities = [
    {
      title: "Cross-Platform API Integrations",
      desc: "Connect disconnected systems—CRMs, accounting, inventory, WhatsApp, and email—into unified, automated data pipelines.",
    },
    {
      title: "Background Task Queues & Workers",
      desc: "Reliable, asynchronous background job processors built on Redis and Celery that process millions of events without system slowdown.",
    },
    {
      title: "Automated Document Processing",
      desc: "Extract structured data from PDFs, scanned bills, invoices, and contracts and feed it directly into your databases.",
    },
    {
      title: "Real-Time Event Triggers & Webhooks",
      desc: "Trigger instant business actions when events occur: new orders, payment confirmation, inventory threshold alerts, or client signups.",
    },
    {
      title: "Automated Reporting & Notifications",
      desc: "Deliver daily executive PDF summaries, Slack/WhatsApp operational alerts, and customer notifications on schedule.",
    },
    {
      title: "Error Recovery & Idempotency",
      desc: "Self-healing automation pipelines with automatic retries, dead-letter queues, and real-time failure logging.",
    },
  ];

  const techStack = ["Python", "Node.js", "n8n", "Redis", "Webhooks", "PostgreSQL", "AWS Lambda", "Docker"];

  const relatedCaseStudies = [
    {
      title: "BillAura Financial Engine",
      client: "BillAura Technologies",
      industry: "Financial Automation",
      result: "300% Faster Cycles",
      href: "/work/billaura",
    },
    {
      title: "Kenby Dispatch Automation",
      client: "Ernad Beverages",
      industry: "Operations Workflow",
      result: "99.9% Order Precision",
      href: "/work/kenby-erp",
    },
    {
      title: "Adotzee Admissions Pipeline",
      client: "Adotzee Education",
      industry: "Student Verification",
      result: "120,000+ Students",
      href: "/work/adotzee",
    },
  ];

  const faqs = [
    {
      q: "What types of business processes can be automated?",
      a: "Virtually any repetitive task that involves moving data between systems: invoice processing, payment reconciliation, lead routing, inventory syncing, customer onboarding, and daily reporting.",
    },
    {
      q: "How does custom automation compare to tools like Zapier?",
      a: "While tools like Zapier work for simple point-to-point tasks, they quickly become expensive and fragile. Custom automated pipelines offer zero task limits, complex conditional logic, custom database transformations, and complete security.",
    },
    {
      q: "What happens if an external API goes down during an automated task?",
      a: "Our pipelines use exponential backoff, persistent job queues, and dead-letter logs so that tasks automatically retry when the third party recovers, ensuring zero data loss.",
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
              SERVICE // BUSINESS AUTOMATION
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            Automate Everything <br />
            <span className="font-medium text-[#C0714A]">That Repeats.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            Replace repetitive manual data entry, disconnected spreadsheets, and fragmented tools with robust automated workflows that save hundreds of hours and eliminate operational human error.
          </motion.p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-7 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              <span>Automate Your Workflows</span>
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
              AUTOMATION ARCHITECTURE
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-[#2D151F] tracking-tight">
              Reliable, background event pipelines built for mission-critical operations.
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
              AUTOMATION STACK
            </span>
            <span className="font-sans text-xl font-medium text-[#2D151F]">Queue Engines &amp; Integration Layers</span>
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
              Automated Business Systems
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
              Common questions about business automation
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
            <Link href="/services/ai-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">AI Solutions & Agents</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Automated reasoning, document parsing & chat systems.</span>
            </Link>
            <Link href="/services/software-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Custom Software Development</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Bespoke backend APIs & operational platforms.</span>
            </Link>
            <Link href="/services/erp-solutions" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">ERP Solutions</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Enterprise operations & shop-floor synchronization.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA FOOTER ─── */}
      <section className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] text-center border-t border-[#2D151F]">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF8F3]">
            Ready to eliminate repetitive manual work <br />
            <span className="text-[#C0714A] font-medium">from your operations?</span>
          </h2>
          <p className="font-sans text-base text-[#FAF8F3]/75 max-w-xl font-normal leading-relaxed">
            Tell us about your team&apos;s bottlenecks. We&apos;ll engineer an automated system to solve them permanently.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-colors"
          >
            <span>DISCUSS AUTOMATION</span>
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
