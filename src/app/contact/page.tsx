"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    details: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      setFormStatus("error");
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email.");
      setFormStatus("error");
      return;
    }

    if (!formData.details.trim()) {
      setErrorMessage("Tell us a little about your project.");
      setFormStatus("error");
      return;
    }

    setFormStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setFormStatus("success");
        setFormData({ name: "", email: "", details: "" });
      } else {
        setErrorMessage(data.message || "Something went wrong while sending your message. Please try again.");
        setFormStatus("error");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage("Something went wrong while sending your message. Please try again.");
      setFormStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      {/* Dynamic Navbar */}
      <InternalNavbar active="contact" />

      {/* Main 2-Column Editorial Layout */}
      <main className="max-w-6xl mx-auto pt-36 sm:pt-48 pb-24 px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">

          {/* =========================================================
              LEFT COLUMN — CONTACT STORY & BUSINESS INFO (Approx 45%)
             ========================================================= */}
          <section className="lg:col-span-5 flex flex-col gap-10">

            <div className="flex flex-col gap-6">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
                  LET&apos;S TALK
                </span>
              </motion.div>

              {/* Main Refined Inter Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-[clamp(2.5rem,5.2vw,5.2rem)] font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04]"
              >
                Have a project <br />
                <span className="font-medium text-[#C0714A]">in mind?</span>
              </motion.h1>

              {/* Human Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-base sm:text-lg text-[#2D151F]/75 font-normal leading-relaxed max-w-md pt-1"
              >
                Tell us what you&apos;re trying to build, improve or solve. We&apos;ll help you figure out the right next step for your business.
              </motion.p>
            </div>

            {/* Direct Contact Details Grid */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#2D151F]/10">
              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#C0714A] font-semibold">
                  EMAIL
                </span>
                <a
                  href="mailto:webzio.info@gmail.com"
                  className="font-sans text-sm font-medium text-[#2D151F] hover:text-[#C0714A] transition-colors"
                >
                  webzio.info@gmail.com
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#C0714A] font-semibold">
                  PHONE
                </span>
                <span className="font-sans text-sm font-medium text-[#2D151F]">
                  +91 808986442
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#C0714A] font-semibold">
                  LOCATION
                </span>
                <span className="font-sans text-sm font-medium text-[#2D151F]">
                  Kerala, India
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#C0714A] font-semibold">
                  HOURS
                </span>
                <span className="font-sans text-sm font-medium text-[#2D151F]">
                  Mon–Fri, 9–6
                </span>
              </div>
            </div>

            {/* Instagram Social Area Only */}
            <div className="pt-2">
              <a
                href="https://www.instagram.com/webzio.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-wider font-semibold text-[#2D151F]/60 hover:text-[#C0714A] transition-colors inline-flex items-center gap-2"
              >
                <span>INSTAGRAM</span>
                <span>↗</span>
              </a>
            </div>

          </section>

          {/* =========================================================
              RIGHT COLUMN — CLEAN EDITORIAL FORM / SUCCESS STATE (Approx 55%)
             ========================================================= */}
          <section className="lg:col-span-7 pt-2 lg:pt-0">

            <AnimatePresence mode="wait">
              {formStatus === "success" ? (
                /* Success View */
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-6 py-12 px-8 rounded-3xl bg-[#FFFFFF] border border-[#2D151F]/10 shadow-lg text-center items-center"
                >
                  <span className="w-3 h-3 rounded-full bg-[#C0714A]" />

                  <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
                    THANK YOU
                  </span>

                  <h2 className="font-sans text-3xl sm:text-4xl font-normal text-[#2D151F] tracking-tight">
                    Your message has been sent successfully.
                  </h2>

                  <p className="font-sans text-base text-[#2D151F]/75 font-normal max-w-md">
                    We&apos;ll get back to you soon.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                    <button
                      onClick={() => setFormStatus("idle")}
                      className="font-sans text-xs uppercase tracking-wider font-semibold text-[#2D151F] underline underline-offset-4 hover:text-[#C0714A] transition-colors cursor-pointer"
                    >
                      SEND ANOTHER MESSAGE
                    </button>

                    <span className="hidden sm:inline text-[#2D151F]/30">•</span>

                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 bg-[#2D151F] text-[#FAF8F3] px-6 py-3 rounded-full font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#C0714A] transition-colors"
                    >
                      <span>BACK TO HOME</span>
                      <span>→</span>
                    </Link>
                  </div>
                </motion.div>
              ) : (
                /* Editorial Form View (Name, Email, Project Details Only) */
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                >
                  {/* Name and Email side by side on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-[0.18em] font-semibold text-[#2D151F]/60">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/35 focus:outline-none transition-colors font-sans text-base font-normal"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-[0.18em] font-semibold text-[#2D151F]/60">
                        EMAIL *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@company.com"
                        className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/35 focus:outline-none transition-colors font-sans text-base font-normal"
                        required
                      />
                    </div>
                  </div>

                  {/* Project Details (Full Width Textarea) */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] uppercase tracking-[0.18em] font-semibold text-[#2D151F]/60">
                      WHAT ARE YOU LOOKING TO BUILD? *
                    </label>
                    <textarea
                      name="details"
                      value={formData.details}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project, what you're trying to achieve, or where you're stuck."
                      rows={5}
                      className="w-full bg-transparent border-b border-[#2D151F]/20 focus:border-[#C0714A] py-3 text-[#2D151F] placeholder-[#2D151F]/35 focus:outline-none transition-colors font-sans text-base font-normal resize-none leading-relaxed"
                      required
                    />
                  </div>

                  {/* Error Validation Banner */}
                  {formStatus === "error" && errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-sans text-xs font-medium"
                    >
                      {errorMessage}
                    </motion.div>
                  )}

                  {/* Submit Action */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === "sending"}
                      className="group inline-flex items-center gap-3.5 bg-[#2D151F] text-[#FAF8F3] border-2 border-[#2D151F] px-8 py-3.5 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 hover:bg-[#C0714A] hover:border-[#C0714A] shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      <span>{formStatus === "sending" ? "SENDING..." : "START THE CONVERSATION"}</span>
                      <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                        <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current">
                          <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                          <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
                        </svg>
                      </span>
                    </button>
                  </div>

                </motion.form>
              )}
            </AnimatePresence>

          </section>

        </div>
      </main>

      {/* Minimalist Footer Bar */}
      <footer className="w-full py-12 px-margin-mobile md:px-margin-desktop bg-[#FFFFFF] border-t border-[#2D151F]/10 font-sans">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#2D151F]/55">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-block">
              <span className="font-semibold text-[#2D151F] tracking-wider">WEBZIO INTERNATIONAL</span>
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <nav className="flex items-center gap-6">
            <Link href="/work" className="hover:text-[#2D151F] transition-colors">Work</Link>
            <Link href="/about" className="hover:text-[#2D151F] transition-colors">About</Link>
            <Link href="/services" className="hover:text-[#2D151F] transition-colors">Services</Link>
            <Link href="/contact" className="text-[#2D151F] font-semibold">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
