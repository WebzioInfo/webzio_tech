"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function AIDevelopmentServicePage() {
  const capabilities = [
    {
      title: "Autonomous AI Agents",
      desc: "Goal-oriented AI agents that execute complex, multi-step business workflows, gather information, and coordinate actions across tools.",
    },
    {
      title: "Enterprise RAG & Knowledge Retrieval",
      desc: "Retrieval-Augmented Generation systems connected to your internal databases and document archives for zero-hallucination answers.",
    },
    {
      title: "Custom LLM Integrations",
      desc: "Fine-tuned models and API integrations with OpenAI GPT-4o, Anthropic Claude, and open-source models (Llama, Mistral) for proprietary tasks.",
    },
    {
      title: "Intelligent Document Processing",
      desc: "Automated extraction, classification, and validation of invoices, legal agreements, resumes, and medical records.",
    },
    {
      title: "Conversational AI & Support Bots",
      desc: "Context-aware customer service and lead qualification bots with seamless human-handoff protocols and multi-language support.",
    },
    {
      title: "Predictive Analytics & Recommendation Engines",
      desc: "Machine learning models that forecast demand patterns, detect operational anomalies, and deliver personalized user recommendations.",
    },
  ];

  const techStack = ["Python", "FastAPI", "OpenAI", "LangChain", "RAG", "Vector DBs", "PostgreSQL", "Docker"];

  const relatedCaseStudies = [
    {
      title: "Adotzee Automated Admissions",
      client: "Adotzee Education",
      industry: "Education Technology",
      result: "Instant Evaluation",
      href: "/work/adotzee",
    },
    {
      title: "Kenby Inventory Analytics",
      client: "Ernad Beverages",
      industry: "Manufacturing ERP",
      result: "99.9% Order Precision",
      href: "/work/kenby-erp",
    },
    {
      title: "Aquzio Recovery Intelligence",
      client: "Water Manufacturing",
      industry: "Operations AI",
      result: "Zero Jar Leakage",
      href: "/aquzio",
    },
  ];

  const faqs = [
    {
      q: "How does Webzio ensure AI systems don't hallucinate or leak private data?",
      a: "We implement Retrieval-Augmented Generation (RAG) with strict semantic grounding, verified reference citations, and localized vector indexes. Your proprietary company data is never sent to public training corpora.",
    },
    {
      q: "What is an AI Agent and how can it help my company?",
      a: "An AI agent is an autonomous software program that can read emails, process invoices, extract records from PDFs, query databases, and trigger API actions without manual human intervention.",
    },
    {
      q: "Can AI integrate with our existing database or ERP?",
      a: "Yes. We build custom API bridges and middleware that securely connect AI models directly to PostgreSQL, SQL Server, MongoDB, or legacy operational software.",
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
              SERVICE // ARTIFICIAL INTELLIGENCE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-[clamp(2.5rem,5.5vw,5.5rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
          >
            Custom AI Solutions &amp; <br />
            <span className="font-medium text-[#C0714A]">Intelligent Automation.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl pt-2"
          >
            We engineer autonomous AI agents, enterprise RAG knowledge engines, and intelligent software integrations that automate repetitive manual labor and empower smarter business decisions.
          </motion.p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-7 py-3.5 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
            >
              <span>Build Your AI Solution</span>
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
              AI CAPABILITIES
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-[#2D151F] tracking-tight">
              Production-grade AI engineered for business impact.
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
              AI ARCHITECTURE
            </span>
            <span className="font-sans text-xl font-medium text-[#2D151F]">Frameworks &amp; Model Runtimes</span>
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
              Related Intelligent Systems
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
              Common questions about our AI development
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
            <Link href="/services/business-automation" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Business Automation</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Automated workflow pipelines & sync integrations.</span>
            </Link>
            <Link href="/services/software-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">Custom Software Development</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Bespoke backend APIs & operational platforms.</span>
            </Link>
            <Link href="/services/saas-development" className="p-5 rounded-2xl bg-[#F4F3DC] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-colors flex flex-col gap-1.5">
              <span className="font-sans text-sm font-semibold text-[#2D151F]">SaaS Platform Engineering</span>
              <span className="font-sans text-xs text-[#2D151F]/70">Intelligent AI features built into scalable products.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA FOOTER ─── */}
      <section className="w-full py-24 px-margin-mobile md:px-margin-desktop bg-[#2D151F] text-[#FAF8F3] text-center border-t border-[#2D151F]">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF8F3]">
            Ready to integrate AI <br />
            <span className="text-[#C0714A] font-medium">into your business workflows?</span>
          </h2>
          <p className="font-sans text-base text-[#FAF8F3]/75 max-w-xl font-normal leading-relaxed">
            Let&apos;s evaluate where intelligent automation can save hours of manual time and unlock measurable competitive advantage.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-colors"
          >
            <span>TALK TO AN AI ENGINEER</span>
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
