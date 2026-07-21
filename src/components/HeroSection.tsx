"use client";

import React, { useRef } from "react";
import Navbar from "./Navbar";
import "./HeroSection.css";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <div className="hero-frame-shell">
      {/* ─── Integrated Sculpted Notch Navigation ─── */}
      <Navbar />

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
            </a>
            <a href="#capabilities" className="hero__btn hero__btn--secondary">
              <span>Explore Work</span>
            </a>
          </div>
        </div>

        {/* Center Canvas: Typography & Headline */}
        <div className="hero__content">
          <div className="hero__kicker">
            <span className="hero__dot" />
            <span>Digital Product Engineering Studio</span>
          </div>

          <h1 className="hero__headline">
            <span className="hero__line hero__line--1">Engineering</span>
            <span className="hero__line hero__line--2">Future-Proof</span>
            <span className="hero__line hero__line--3">Digital Fabric</span>
          </h1>

          <p className="hero__desc">
            We build high-performance web applications, scalable cloud platforms, and intelligent automation for modern enterprises.
          </p>
        </div>
      </section>
    </div>
  );
}
