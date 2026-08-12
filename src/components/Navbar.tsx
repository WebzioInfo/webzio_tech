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
        <Link href="/" className="hero-nav__logo" aria-label="Webzio Home">
          <Image src={logoImg} alt="Webzio International" priority className="hero-nav__logo-img" />
        </Link>

        {/* Homepage Desktop Links */}
        <ul className="hero-nav__links">
          <li><Link href="/work">Work</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/#testimonials">Company</Link></li>
        </ul>

        {/* Integrated CTA Pill */}
        <Link href="/#contact" className="hero-nav__cta">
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
          <li><Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link></li>
          <li><Link href="/#ecosystem" onClick={() => setMobileMenuOpen(false)}>Technology</Link></li>
          <li><Link href="/#testimonials" onClick={() => setMobileMenuOpen(false)}>Company</Link></li>
        </ul>
        <Link href="/#contact" className="hero-nav__mobile-cta" onClick={() => setMobileMenuOpen(false)}>
          Start Project
        </Link>
      </div>
    </nav>
  );
}
