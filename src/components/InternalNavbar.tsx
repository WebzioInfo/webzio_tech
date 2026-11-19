"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import logoImg from "../../public/webzio-logo.png";
import "./HeroSection.css";

interface InternalNavbarProps {
  active?: "work" | "about" | "services" | "contact" | "founder" | string;
}

export default function InternalNavbar({ active }: InternalNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);
  });

  // Strict External Navigation Links: Work | About | Services
  const navLinks = [
    { id: "work", label: "Work", href: "/work" },
    { id: "about", label: "About", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
  ];

  return (
    <div className="fixed top-[max(8px,env(safe-area-inset-top))] sm:top-6 inset-x-0 z-50 pointer-events-none flex justify-center px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: isScrolled ? 0.96 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 24,
          mass: 0.8,
        }}
        className={`pointer-events-auto relative w-[calc(100vw-32px)] max-w-[390px] md:w-full md:max-w-[860px] h-[56px] md:h-auto bg-[#2D151F] text-[#FAF8F3] rounded-full border border-[#FAF8F3]/15 px-5 md:px-8 py-2.5 flex items-center justify-between transition-all duration-300 backdrop-blur-xl ${
          isScrolled
            ? "shadow-2xl shadow-[#2D151F]/45 bg-[#2D151F]/95 border-[#FAF8F3]/25"
            : "shadow-xl shadow-[#2D151F]/25 bg-[#2D151F]"
        }`}
      >
        {/* Webzio Logo */}
        <Link href="/" className="hero-nav__logo" aria-label="Webzio Technology Home">
          <Image
            src={logoImg}
            alt="Webzio Technology"
            priority
            className="hero-nav__logo-img"
          />
        </Link>

        {/* External Pages Desktop Links: Work | About | Services | Company ▾ */}
        <ul className="hero-nav__links hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isLinkActive = active
              ? active === link.id
              : (pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href)));

            if (link.id === "services") {
              return (
                <li key={link.id} className="relative group">
                  <Link
                    href={link.href}
                    className={`transition-colors duration-200 flex items-center gap-1 py-1.5 px-3 rounded-full ${
                      isLinkActive ? "!text-[#F4F3DC] font-semibold" : ""
                    }`}
                  >
                    <span>{link.label}</span>
                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 opacity-70" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {isLinkActive && (
                      <motion.span
                        layoutId="activePill"
                        className="absolute inset-0 rounded-full bg-[#FAF8F3]/15 border border-[#FAF8F3]/20 -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-[#2D151F] border border-[#FAF8F3]/15 rounded-2xl p-2 shadow-2xl backdrop-blur-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col gap-1 z-50">
                    <Link href="/services/web-development" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                      Web Development
                    </Link>
                    <Link href="/services/software-development" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                      Custom Software
                    </Link>
                    <Link href="/services/ai-development" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                      AI Solutions
                    </Link>
                    <Link href="/services/saas-development" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                      SaaS Platforms
                    </Link>
                    <Link href="/services/erp-solutions" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                      ERP Solutions
                    </Link>
                    <Link href="/services" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#C0714A] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors font-semibold border-t border-[#FAF8F3]/10 mt-1">
                      All Services →
                    </Link>
                  </div>
                </li>
              );
            }

            return (
              <li key={link.id} className="relative">
                <Link
                  href={link.href}
                  className={`transition-colors duration-200 block py-1.5 px-3 rounded-full ${
                    isLinkActive ? "!text-[#F4F3DC] font-semibold" : ""
                  }`}
                >
                  {link.label}
                  {isLinkActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-[#FAF8F3]/15 border border-[#FAF8F3]/20 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}

          {/* Company Dropdown */}
          <li className="relative group">
            <span className="flex items-center gap-1 cursor-pointer py-1.5 px-3 rounded-full text-[#FAF8F3]/80 hover:text-[#FAF8F3] transition-colors">
              <span>Company</span>
              <svg className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 opacity-70" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-44 bg-[#2D151F] border border-[#FAF8F3]/15 rounded-2xl p-2 shadow-2xl backdrop-blur-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col gap-1 z-50">
              <Link href="/founder" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                Founder
              </Link>
              <Link href="/careers" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                Careers
              </Link>
              <Link href="/aquzio" className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xl transition-colors">
                Aquzio
              </Link>
            </div>
          </li>
        </ul>

        {/* CTA Button Pill: Start Project */}
        <div className="hidden md:block shrink-0">
          <Link href="/contact" className="hero-nav__cta">
            <span>Start Project</span>
            <svg className="hero-nav__cta-arrow" viewBox="0 0 16 16" fill="none">
              <path
                d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="flex md:hidden flex-col justify-center items-center gap-[5px] w-9 h-9 p-1 bg-transparent border-0 cursor-pointer shrink-0 z-10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`block w-5 h-[2px] bg-[#F4F3DC] rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-[#F4F3DC] rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute top-full left-0 right-0 mt-3 bg-[#2D151F] border border-[#FAF8F3]/15 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl flex flex-col gap-4 md:hidden pointer-events-auto"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isLinkActive = active
                    ? active === link.id
                    : (pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href)));

                  if (link.id === "services") {
                    return (
                      <li key={link.id} className="flex flex-col gap-1">
                        <Link
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block px-4 py-2.5 rounded-2xl font-mono text-xs uppercase tracking-widest transition-colors ${
                            isLinkActive
                              ? "bg-[#FAF8F3]/15 text-[#FAF8F3] font-bold"
                              : "text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/10 hover:text-[#FAF8F3]"
                          }`}
                        >
                          {link.label}
                        </Link>
                        <div className="flex flex-col gap-1 pl-4 ml-3 border-l border-[#FAF8F3]/15">
                          <Link href="/services/web-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] py-1">
                            Web Development
                          </Link>
                          <Link href="/services/software-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] py-1">
                            Custom Software
                          </Link>
                          <Link href="/services/ai-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] py-1">
                            AI Solutions
                          </Link>
                          <Link href="/services/saas-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] py-1">
                            SaaS Platforms
                          </Link>
                          <Link href="/services/erp-solutions" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3] py-1">
                            ERP Solutions
                          </Link>
                        </div>
                      </li>
                    );
                  }

                  return (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-2.5 rounded-2xl font-mono text-xs uppercase tracking-widest transition-colors ${
                          isLinkActive
                            ? "bg-[#FAF8F3]/15 text-[#FAF8F3] font-bold"
                            : "text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/10 hover:text-[#FAF8F3]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}

                <li className="flex flex-col gap-1 px-4 py-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#FAF8F3]/50 font-bold">
                    Company
                  </span>
                  <div className="flex flex-col gap-1 pl-3 border-l border-[#FAF8F3]/15 mt-1">
                    <Link
                      href="/founder"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3]"
                    >
                      Founder
                    </Link>
                    <Link
                      href="/careers"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3]"
                    >
                      Careers
                    </Link>
                    <Link
                      href="/aquzio"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 font-mono text-xs uppercase tracking-wider text-[#FAF8F3]/80 hover:text-[#FAF8F3]"
                    >
                      Aquzio
                    </Link>
                  </div>
                </li>
              </ul>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="hero-nav__cta justify-center w-full"
              >
                <span>Start Project</span>
                <svg className="hero-nav__cta-arrow" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
