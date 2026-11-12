"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Navbar from "./Navbar";
import DarkSpotlight from "./DarkSpotlight";
import "./HeroSection.css";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <div className="hero-frame-shell">
      {/* ─── Integrated Sculpted Notch Navigation (LOCKED) ─── */}
      <Navbar />

      {/* ─── Exact Reference Reconstruction Hero ─── */}
      <section ref={heroRef} className="hero hero-visible" aria-label="Webzio Hero Canvas">
        {/* Subtle grid background */}
        <div className="hero__grid-lines" aria-hidden="true">
          <span className="hero__grid-line hero__grid-line--v1" />
          <span className="hero__grid-line hero__grid-line--v2" />
        </div>

        {/* DarkSpotlight Overlay Layer (Zero layout footprint, absolute inset-0) */}
        <div className="hero__spotlight-layer" aria-hidden="true">
          <DarkSpotlight
            className="w-full h-full"
            raysOrigin="top-center"
            raysColor="#0A0A0A"
            raysSpeed={1.2}
            lightSpread={2.2}
            rayLength={1.6}
            pulsating={false}
            fadeDistance={1.1}
            saturation={1}
            followMouse={false}
            noiseAmount={0.04}
            distortion={0.02}
          />
        </div>

        {/* Optically Centered Controlled Art-Directed Composition */}
        <div className="hero__reference-canvas">
          {/* Accessible Semantic H1 for Search Engines & Screen Readers */}
          <h1 className="sr-only">
            Webzio Technology — Digital Product Engineering &amp; Custom Software Development
          </h1>
          
          {/* Top Muted Kicker Label */}
          <div className="hero__kicker-label">
            <span>DIGITAL PRODUCT ENGINEERING</span>
          </div>

          {/* Headline Composition Block */}
          <div className="hero__sentence-composition" aria-label="All the digital services you need, right for your business">

            {/* Line 1: All [OVERLAPPING TRIPLE THUMBNAIL CLUSTER] the digital services */}
            <div className="hero__row hero__row--1">
              <span className="hero__word hero__word--cap">All</span>
              
              {/* Layered Overlapping Image Cluster */}
              <div className="hero__inline-cluster" aria-hidden="true">
                <div className="hero__cluster-card hero__cluster-card--1">
                  <Image
                    src="/images/product-ui-1.png"
                    alt="Webzio SaaS Cloud Interface"
                    width={48}
                    height={48}
                    className="hero__cluster-img"
                  />
                </div>
                <div className="hero__cluster-card hero__cluster-card--middle">
                  <Image
                    src="/webzio-logo.png"
                    alt="Webzio Technology Brand Icon"
                    width={48}
                    height={48}
                    className="hero__cluster-img hero__cluster-img--logo"
                  />
                </div>
                <div className="hero__cluster-card hero__cluster-card--3">
                  <Image
                    src="/images/product-ui-2.png"
                    alt="Webzio Digital Product Interface"
                    width={48}
                    height={48}
                    className="hero__cluster-img"
                  />
                </div>
              </div>

              <span className="hero__word">the digital services</span>
            </div>

            {/* Line 2: you need [INCREASED ORANGE ARROW], right */}
            <div className="hero__row hero__row--2">
              <span className="hero__word">you need</span>

              {/* Increased size arrow inline group with tight word gaps */}
              <span className="hero__arrow-inline-group" aria-hidden="true">
                <Image
                  src="/images/hero-arrow.png"
                  alt=""
                  width={165}
                  height={68}
                  className="hero__uploaded-arrow-img"
                  style={{ width: "auto", height: "auto" }}
                  priority
                />
                <span className="hero__comma">,</span>
              </span>

              <span className="hero__word">right</span>
            </div>

            {/* Line 3: for your [EMBEDDED CTA PILL] business */}
            <div className="hero__row hero__row--3">
              <span className="hero__word">for your</span>

              {/* Embedded Sentence CTA Pill */}
              <a href="/contact" className="hero__embedded-cta-pill" aria-label="Get started with Webzio Technology">
                <span>GET STARTED</span>
              </a>

              <span className="hero__word">business</span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
