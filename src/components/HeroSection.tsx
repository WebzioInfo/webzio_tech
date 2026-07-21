"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import logoImg from "../../public/webzio-logo.png";
import "./HeroSection.css";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="hero-frame-shell">
      {/* ─── Integrated Sculpted Notch Navigation ─── */}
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
          <a href="/" className="hero-nav__logo" aria-label="Webzio Home">
            <Image
              src={logoImg}
              alt="Webzio International"
              priority
              className="hero-nav__logo-img"
            />
          </a>

          {/* Desktop Links */}
          <ul className="hero-nav__links">
            <li><a href="/#capabilities">Work</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/#ecosystem">Technology</a></li>
            <li><a href="/#testimonials">Company</a></li>
          </ul>

          {/* Integrated CTA Pill */}
          <a href="/#contact" className="hero-nav__cta">
            <span>Start Project</span>
            <svg className="hero-nav__cta-arrow" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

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
            <li><a href="/#capabilities" onClick={() => setMobileMenuOpen(false)}>Work</a></li>
            <li><a href="/services" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
            <li><a href="/#ecosystem" onClick={() => setMobileMenuOpen(false)}>Technology</a></li>
            <li><a href="/#testimonials" onClick={() => setMobileMenuOpen(false)}>Company</a></li>
          </ul>
          <a href="/#contact" className="hero-nav__mobile-cta" onClick={() => setMobileMenuOpen(false)}>
            Start Project
          </a>
        </div>
      </nav>

      {/* ─── Hero Section (Framed Canvas) ─── */}
      <section ref={heroRef} className="hero hero-visible">

        {/* Subtle architectural grid lines */}
        <div className="hero__grid-lines" aria-hidden="true">
          <span className="hero__grid-line hero__grid-line--v1" />
          <span className="hero__grid-line hero__grid-line--v2" />
          <span className="hero__grid-line hero__grid-line--h1" />
          <span className="hero__grid-line hero__grid-line--h2" />
        </div>

        {/* Lower-Left Section: Supporting Copy & Action Buttons */}
        <div className="hero__meta">
          <p className="hero__sub">
            Premium software &amp; digital products — crafted with precision.
          </p>

          <div className="hero__buttons">
            <a href="#" className="hero__btn hero__btn--primary">
              <span>Start a Project</span>
              <span className="hero__btn-dot" />
            </a>
            <a href="#" className="hero__btn hero__btn--secondary">
              <span>View Work</span>
              <svg className="hero__btn-arrow" viewBox="0 0 20 20" fill="none">
                <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Centered Headline Composition — Static, No Animation */}
        <div className="hero__editorial-composition">
          <svg
            className="hero__editorial-svg"
            viewBox="0 0 880 430"
            role="img"
            aria-label="Ideas. Engineered."
          >
            <defs>
              {/* Master Typography */}
              <g id="hero-headline-text">
                <text
                  x="65"
                  y="155"
                  className="hero__svg-text hero__svg-text--1"
                >
                  Ideas.
                </text>
                <text
                  x="65"
                  y="310"
                  className="hero__svg-text hero__svg-text--2"
                >
                  Engineered.
                </text>
              </g>

              {/* 6-Cut Architectural Polygon Shape */}
              <path
                id="hero-maroon-architectural-path"
                d="M 50 65 
                   L 550 25 
                   C 565 24, 575 32, 580 45 
                   L 630 185 
                   L 575 220 
                   C 568 225, 568 235, 572 242 
                   L 615 355 
                   C 620 368, 612 380, 598 385 
                   L 90 405 
                   C 75 407, 62 396, 58 382 
                   L 20 230 
                   C 18 220, 24 210, 32 205 
                   L 50 65 
                   Z"
              />

              {/* Clip Path: Inside Shape */}
              <clipPath id="hero-inside-shape-clip">
                <use href="#hero-maroon-architectural-path" />
              </clipPath>

              {/* Mask: Outside Shape */}
              <mask id="hero-outside-shape-mask">
                <rect width="100%" height="100%" fill="#FFFFFF" />
                <use href="#hero-maroon-architectural-path" fill="#000000" />
              </mask>
            </defs>

            {/* Layer 1: Solid Deep Maroon Shape */}
            <use href="#hero-maroon-architectural-path" fill="#2D151F" />

            {/* Layer 2: White Text Inside Shape */}
            <g clipPath="url(#hero-inside-shape-clip)">
              <use href="#hero-headline-text" fill="#FFFFFF" />
            </g>

            {/* Layer 3: Maroon Text Outside Shape */}
            <g mask="url(#hero-outside-shape-mask)">
              <use href="#hero-headline-text" fill="#2D151F" />
            </g>
          </svg>
        </div>

        {/* Right Side — Premium Abstract Composition */}
        <div className="hero__composition" aria-hidden="true">
          {/* Large diagonal maroon panel */}
          {/* <div className="hero__geo hero__geo--panel" /> */}

          {/* Oversized circle cropped at viewport edge */}
          <div className="hero__geo hero__geo--circle" />

          {/* Small architectural cross */}
          <svg
            className="hero__geo hero__geo--cross"
            viewBox="0 0 32 32"
            fill="none"
          >
            <line x1="16" y1="0" x2="16" y2="32" stroke="#2D151F" strokeWidth="0.75" />
            <line x1="0" y1="16" x2="32" y2="16" stroke="#2D151F" strokeWidth="0.75" />
          </svg>

          {/* Hairline diagonal */}
          <div className="hero__geo hero__geo--diagonal" />

          {/* Soft shadow orb for depth */}
          <div className="hero__geo hero__geo--orb" />

          {/* Micro typography element */}
          <span className="hero__geo hero__geo--micro">
            WBZ—2025
          </span>
        </div>

        {/* Bottom edge detail */}
        <div className="hero__edge" aria-hidden="true">
          <span className="hero__edge-label">Scroll to explore</span>
          <span className="hero__edge-line" />
        </div>
      </section>
    </div>
  );
}
