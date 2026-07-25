"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import logoImg from "../../../public/webzio-logo.png";

export default function AboutNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);
  });

  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Works", href: "/work" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full pt-4 sm:pt-6 px-4 sm:px-8 pointer-events-none flex justify-center">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto w-full max-w-5xl rounded-full border px-4 sm:px-8 py-3 flex items-center justify-between transition-all duration-300 backdrop-blur-xl ${
          isScrolled
            ? "bg-[#2D151F]/90 border-[#F4F3DC]/20 shadow-[0_16px_36px_rgba(0,0,0,0.4)]"
            : "bg-[#2D151F]/70 border-[#F4F3DC]/10 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
        }`}
      >
        {/* Left: Webzio Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="Webzio Home">
          <Image
            src={logoImg}
            alt="Webzio Studio"
            width={120}
            height={32}
            priority
            className="h-7 w-auto object-contain transition-opacity duration-300 group-hover:opacity-85"
          />
        </Link>

        {/* Center: Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 font-inter text-xs font-medium tracking-wide text-[#F4F3DC]/70">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-[#F4F3DC] font-semibold"
                      : "hover:text-[#F4F3DC]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="aboutActiveTab"
                      className="absolute inset-0 rounded-full bg-[#F4F3DC]/10 border border-[#F4F3DC]/15"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 bg-[#F4F3DC] text-[#2D151F] px-5 py-2 rounded-full font-inter text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95 shadow-lg"
          >
            <span>Let&apos;s Talk</span>
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5 fill-current transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8 8.22 4.28a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
              <path d="M13 8H2.75a.75.75 0 0 1 0-1.5H13a.75.75 0 0 1 0 1.5z" />
            </svg>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#F4F3DC] p-1.5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="pointer-events-auto fixed inset-x-4 top-20 z-40 md:hidden bg-[#2D151F] border border-[#F4F3DC]/20 rounded-2xl p-6 shadow-2xl backdrop-blur-2xl"
          >
            <ul className="flex flex-col gap-4 font-inter text-sm font-medium text-[#F4F3DC]/80">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 border-b border-[#F4F3DC]/10 hover:text-[#F4F3DC]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F4F3DC] text-[#2D151F] px-5 py-3 rounded-full font-inter text-xs font-bold tracking-wider uppercase"
                >
                  <span>Let&apos;s Talk</span>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
