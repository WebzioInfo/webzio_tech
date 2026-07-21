"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logoImg from "../../public/webzio-logo.png";
import "./HeroSection.css";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="hero-nav">
      <div className="hero-nav__notch">
        {/* Smooth Continuous Transition Fillets */}
        <span className="hero-nav__fillet hero-nav__fillet--left" aria-hidden="true">
          <svg viewBox="0 0 25 25" width="25" height="25" className="hero-nav__fillet-svg" shapeRendering="geometricPrecision">
            <path d="M 25 0 L 25 25 C 25 11.2 13.8 0 0 0 Z" fill="#2D151F" />
          </svg>
        </span>
        <span className="hero-nav__fillet hero-nav__fillet--right" aria-hidden="true">
          <svg viewBox="0 0 25 25" width="25" height="25" className="hero-nav__fillet-svg" shapeRendering="geometricPrecision">
            <path d="M 0 0 L 0 25 C 0 11.2 11.2 0 25 0 Z" fill="#2D151F" />
          </svg>
        </span>

        {/* Logo */}
        <Link href="/" className="hero-nav__logo" aria-label="Webzio Home">
          <Image src={logoImg} alt="Webzio International" priority className="hero-nav__logo-img" />
        </Link>

        {/* Desktop Links */}
        <ul className="hero-nav__links">
          <li><Link href="/#capabilities">Work</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/#ecosystem">Technology</Link></li>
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
          <li><Link href="/#capabilities" onClick={() => setMobileMenuOpen(false)}>Work</Link></li>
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
