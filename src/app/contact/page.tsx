"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    details: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 3000);
      return;
    }

    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        budget: "",
        details: "",
      });
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#F4F3DC] font-inter overflow-x-hidden">
      {/* Reused Webzio Dynamic Island Navigation */}
      <InternalNavbar active="contact" />

      {/* Two-Column Editorial Layout */}
      <main className="max-w-7xl mx-auto pt-36 sm:pt-44 pb-20 px-margin-mobile md:px-margin-desktop min-h-[calc(100vh-140px)] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Approx 45%) */}
          <section className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-label-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
                CONTACT
              </span>
              <h1 className="font-display-hero text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D151F] leading-tight tracking-tight">
                Let&apos;s Build <br />
                Something <br />
                <span className="font-serif italic font-normal text-[#C0714A]">Exceptional.</span>
              </h1>
              <p className="font-body-md text-sm text-[#2D151F]/80 leading-relaxed max-w-sm">
                We craft scale-ready applications and high-fidelity interfaces. Reach out to collaborate with our senior design and engineering studio.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
              {["Instagram", "LinkedIn", "GitHub", "Behance", "X"].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-mono text-[10px] uppercase tracking-wider text-[#2D151F]/60 hover:text-[#C0714A] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </section>

          {/* Right Column (Approx 55%) */}
          <section className="lg:col-span-7 flex flex-col gap-10">
            
            {/* Top Row: Business Information */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-b border-[#2D151F]/10 pb-10">
              <div>
                <span className="font-label-mono text-[10px] text-[#C0714A] font-bold uppercase tracking-wider block mb-1">
                  EMAIL
                </span>
                <a href="mailto:hello@webzio.in" className="font-body-md text-sm font-semibold hover:text-[#C0714A] transition-colors">
                  hello@webzio.in
                </a>
              </div>
              <div>
                <span className="font-label-mono text-[10px] text-[#C0714A] font-bold uppercase tracking-wider block mb-1">
                  PHONE
                </span>
                <span className="font-body-md text-sm font-semibold">
                  +91 9846 123 456
                </span>
              </div>
              <div>
                <span className="font-label-mono text-[10px] text-[#C0714A] font-bold uppercase tracking-wider block mb-1">
                  LOCATION
                </span>
                <span className="font-body-md text-sm font-semibold">
                  Kerala, India
                </span>
              </div>
              <div>
                <span className="font-label-mono text-[10px] text-[#C0714A] font-bold uppercase tracking-wider block mb-1">
                  HOURS
                </span>
                <span className="font-body-md text-sm font-semibold">
                  Mon–Fri, 9–6
                </span>
              </div>
            </div>

            {/* Minimal Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Name */}
                <div className="flex flex-col">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name *"
                    className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/40 focus:outline-none transition-colors font-body-md text-sm"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email *"
                    className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/40 focus:outline-none transition-colors font-body-md text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Company */}
                <div className="flex flex-col">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company (Optional)"
                    className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/40 focus:outline-none transition-colors font-body-md text-sm"
                  />
                </div>

                {/* Project Budget Dropdown */}
                <div className="flex flex-col">
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F]/70 focus:outline-none transition-colors font-body-md text-sm cursor-pointer"
                  >
                    <option value="" disabled className="bg-[#F4F1EA] text-[#2D151F]/50">Project Budget (Optional)</option>
                    <option value="under-10k" className="bg-[#F4F1EA] text-[#2D151F]">Under $10k</option>
                    <option value="10k-25k" className="bg-[#F4F1EA] text-[#2D151F]">$10k – $25k</option>
                    <option value="25k-50k" className="bg-[#F4F1EA] text-[#2D151F]">$25k – $50k</option>
                    <option value="above-50k" className="bg-[#F4F1EA] text-[#2D151F]">Above $50k</option>
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-col">
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Project Details *"
                  rows={4}
                  className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/40 focus:outline-none transition-colors font-body-md text-sm resize-none"
                  required
                />
              </div>

              {/* Submit Button & Status */}
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4 relative">
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="group inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-8 py-3.5 rounded-full font-label-mono text-xs tracking-wider uppercase font-bold transition-all duration-300 hover:bg-[#C0714A] active:scale-95 shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <span>{formStatus === "sending" ? "Transmitting..." : "Send Inquiry"}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>

                <AnimatePresence>
                  {formStatus === "success" && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs font-label-mono text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md"
                    >
                      [ INQUIRY SECURED. OUR TEAM WILL TRANSMIT BACK ]
                    </motion.span>
                  )}
                  {formStatus === "error" && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs font-label-mono text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-md"
                    >
                      [ TRANSMISSION ERROR: FILL OUT REQUIRED FIELDS ]
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </section>

        </div>
      </main>

      {/* Website Footer (Reused Homepage Design Exactly) */}
      <footer className="w-full py-12 md:py-margin-desktop px-margin-mobile md:px-margin-desktop flex flex-col gap-gutter bg-[#2D151F] border-t border-[#F4F1EA]/10 text-[#F4F1EA]">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-12">
          <div className="relative w-full max-w-[280px] sm:max-w-[420px] md:max-w-[550px] lg:max-w-[650px] flex items-center justify-center md:justify-start">
            <Image
              src="/webzio-footer-logo.png"
              alt="Webzio"
              width={650}
              height={180}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a
              className="text-[#F4F1EA]/70 font-label-mono hover:italic transition-all py-2 px-3 text-xs"
              href="#"
            >
              TERMINAL
            </a>
            <a
              className="text-[#F4F1EA]/70 font-label-mono hover:italic transition-all py-2 px-3 text-xs"
              href="#"
            >
              PRIVACY
            </a>
            <a
              className="text-[#F4F1EA]/70 font-label-mono hover:italic transition-all py-2 px-3 text-xs"
              href="#"
            >
              ENCRYPT
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-0 pt-8 border-t border-[#F4F1EA]/10 text-center md:text-left">
          <p className="text-[#F4F1EA]/70 font-label-mono text-xs md:text-sm">
            ©{new Date().getFullYear()} WEBZIO TECH. ALL RIGHTS RESERVED. BEYOND THE LINE.
          </p>
          <div className="flex gap-4 items-center justify-center">
            <span className="font-label-mono text-[#F4F1EA] text-xs md:text-sm">
              V.01-ALPHA-CORE
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
