"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import logoImg from "../../public/webzio-logo.png";
import "./HeroSection.css";

interface InternalNavbarProps {
  active?: "work" | "about" | "services" | "contact" | string;
}

export default function InternalNavbar({ active }: InternalNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);
  });

  // Strict External Navigation Links: Work | About | Services | Contact
  const navLinks = [
    { id: "work", label: "Work", href: "/work" },
    { id: "about", label: "About", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
    { id: "contact", label: "Contact", href: "/contact" },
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
        <Link href="/" className="hero-nav__logo" aria-label="Webzio Home">
          <Image
            src={logoImg}
            alt="Webzio International"
            priority
            className="hero-nav__logo-img"
          />
        </Link>

        {/* External Pages Desktop Links: Work | About | Services | Contact */}
        <ul className="hero-nav__links hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isLinkActive = active
              ? active === link.id
              : (pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href)));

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
        </ul>

        {/* CTA Button Pill: Start Project */}
        <div className="hidden md:block shrink-0">
          <Link href="/#contact" className="hero-nav__cta">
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
          className={`flex md:hidden flex-col justify-center gap-[5px] w-9 h-9 p-1.5 bg-transparent border-0 cursor-pointer shrink-0 ${
            mobileMenuOpen ? "hero-nav__hamburger--open" : ""
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="block w-full h-[2px] bg-[#F4F3DC] rounded-full transition-all duration-300" />
          <span className="block w-full h-[2px] bg-[#F4F3DC] rounded-full transition-all duration-300" />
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
              </ul>

              <Link
                href="/#contact"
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
