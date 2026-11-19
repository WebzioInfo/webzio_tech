"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logoImg from "../../public/webzio-logo.png";
import "./HeroSection.css";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="hero-nav" data-variant="home">
      <div className="hero-nav__notch">
        {/* Smooth Continuous Transition Fillets */}
        <span className="hero-nav__fillet hero-nav__fillet--left" aria-hidden="true">
          <svg viewBox="0 0 52 30" width="52" height="30" className="hero-nav__fillet-svg" shapeRendering="geometricPrecision" preserveAspectRatio="none">
            <path d="M 52 0 L 52 30 C 52 14 26 0 0 0 Z" fill="#2D151F" />
          </svg>
        </span>
        <span className="hero-nav__fillet hero-nav__fillet--right" aria-hidden="true">
          <svg viewBox="0 0 52 30" width="52" height="30" className="hero-nav__fillet-svg" shapeRendering="geometricPrecision" preserveAspectRatio="none">
            <path d="M 0 0 L 0 30 C 0 14 26 0 52 0 Z" fill="#2D151F" />
          </svg>
        </span>

        {/* Logo */}
        <Link href="/" className="hero-nav__logo" aria-label="Webzio Technology Home">
          <Image src={logoImg} alt="Webzio Technology" priority className="hero-nav__logo-img" />
        </Link>

        {/* Homepage Desktop Links */}
        <ul className="hero-nav__links">
          <li><Link href="/work">Work</Link></li>
          <li className="relative group">
            <Link href="/services" className="flex items-center gap-1 text-[#FAF8F3]/80 hover:text-[#FAF8F3] font-medium text-[13px] tracking-wide py-1.5 transition-colors">
              <span>Services</span>
              <svg className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 opacity-70" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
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
          <li><Link href="/about">About</Link></li>
          <li className="relative group">
            <span className="flex items-center gap-1 cursor-pointer text-[#FAF8F3]/80 hover:text-[#FAF8F3] font-medium text-[13px] tracking-wide py-1.5 transition-colors">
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

        {/* Integrated CTA Pill */}
        <Link href="/contact" className="hero-nav__cta">
          <span>Start Project</span>
          <svg className="hero-nav__cta-arrow" viewBox="0 0 16 16" fill="none">
            <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        {/* Mobile Hamburger */}
        <button
          className={`hero-nav__hamburger ${mobileMenuOpen ? "hero-nav__hamburger--open" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`hero-nav__mobile-menu ${mobileMenuOpen ? "hero-nav__mobile-menu--open" : ""}`}>
        <ul>
          <li><Link href="/work" onClick={() => setMobileMenuOpen(false)}>Work</Link></li>
          <li className="flex flex-col gap-1 py-1">
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-[#FAF8F3]">
              Services
            </Link>
            <div className="flex flex-col gap-1 pl-3 border-l border-[#FAF8F3]/15">
              <Link href="/services/web-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                Web Development
              </Link>
              <Link href="/services/software-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                Custom Software
              </Link>
              <Link href="/services/ai-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                AI Solutions
              </Link>
              <Link href="/services/saas-development" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                SaaS Platforms
              </Link>
              <Link href="/services/erp-solutions" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                ERP Solutions
              </Link>
            </div>
          </li>
          <li><Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link></li>
          <li className="flex flex-col gap-1 py-1">
            <span className="text-[10px] uppercase tracking-widest text-[#FAF8F3]/50 font-mono font-semibold px-1">Company</span>
            <div className="flex flex-col gap-1 pl-3 border-l border-[#FAF8F3]/15">
              <Link href="/founder" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                Founder
              </Link>
              <Link href="/careers" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                Careers
              </Link>
              <Link href="/aquzio" onClick={() => setMobileMenuOpen(false)} className="text-xs text-[#FAF8F3]/80 hover:text-[#FAF8F3]">
                Aquzio
              </Link>
            </div>
          </li>
        </ul>
        <Link href="/contact" className="hero-nav__mobile-cta" onClick={() => setMobileMenuOpen(false)}>
          Start Project
        </Link>
      </div>
    </nav>
  );
}
