"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Lenis from "lenis";
import logoImg from "../../../public/webzio-logo.png";
import "@/components/HeroSection.css";

/* ─────────────────────────────────────────────────────────────
   WEBZIO SERVICES EXPERIENCE — PRODUCTION SERVICE SHOWCASE
   
   Aesthetics: Apple Vision Pro, Linear.app, Nothing.tech, Stripe Sessions, Awwwards.
   Palette: Drafting Cream (#F4F1EA), Deep Maroon (#2D151F), CAD Rust Accent (#C0714A).
   
   Content Architecture:
   - 8 Core Webzio Services: AI Solutions, SaaS Development, Custom Software, Website Development, ERP Solutions, Business Automation, Cloud Deployment, SEO & Growth.
   - Clean Service Showcase Layout: Title, Description, Highlighted Value Prop, Tech Stack Chips, Primary CTA.
   - Zero-noise UI: Removed placeholder engineering metadata & fake CAD graphics.
   - 100% Preserved Motion System: Carousel animation, arc path, timing, scroll snapping, z-index layering, and viewport layout remain pixel-perfect identical.
   ───────────────────────────────────────────────────────────── */

export interface WebzioService {
  id: string;
  num: string;
  title: string;
  description: string;
  highlight: string;
  stack: string[];
  cta: string;
}

const WEBZIO_SERVICES: WebzioService[] = [
  {
    id: "ai-solutions",
    num: "01",
    title: "AI Solutions",
    description: "Transform your business with intelligent AI systems that automate workflows, enhance decision-making, and create smarter digital experiences. From chatbots to custom AI models, we build solutions that deliver measurable business value.",
    highlight: "Automate • Predict • Scale",
    stack: ["OpenAI", "LangChain", "Python", "RAG", "LLMs", "FastAPI"],
    cta: "Build AI Solutions",
  },
  {
    id: "saas-development",
    num: "02",
    title: "SaaS Development",
    description: "Launch scalable cloud-native SaaS platforms with secure architecture, subscription management, multi-tenancy, and high-performance infrastructure built for rapid growth.",
    highlight: "Cloud-Native • Multi-Tenant • Secure",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Supabase", "AWS", "Stripe"],
    cta: "Build Your SaaS",
  },
  {
    id: "custom-software",
    num: "03",
    title: "Custom Software Development",
    description: "Every business is different. We design and develop tailored software that streamlines operations, improves productivity, and grows alongside your business.",
    highlight: "Built Around Your Business",
    stack: ["React", ".NET", "Node.js", "NestJS", "PostgreSQL", "MongoDB"],
    cta: "Start Your Project",
  },
  {
    id: "website-development",
    num: "04",
    title: "Website Development",
    description: "Create fast, modern, SEO-ready websites that build trust, generate leads, and convert visitors into customers with premium user experiences.",
    highlight: "Fast • Responsive • Conversion Focused",
    stack: ["Next.js", "React", "Astro", "Tailwind", "Framer Motion", "Vercel"],
    cta: "Build Your Website",
  },
  {
    id: "erp-solutions",
    num: "05",
    title: "ERP Solutions",
    description: "Digitize your operations with custom ERP systems that centralize inventory, finance, HR, sales, manufacturing, and business intelligence into one platform.",
    highlight: "One Platform. Complete Control.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker"],
    cta: "Explore ERP Solutions",
  },
  {
    id: "business-automation",
    num: "06",
    title: "Business Automation",
    description: "Replace repetitive manual work with intelligent automation that saves time, reduces operational costs, and improves accuracy across your organization.",
    highlight: "Automate Everything That Repeats",
    stack: ["n8n", "Python", "Node.js", "API Integration", "Zapier", "Webhooks"],
    cta: "Automate Your Workflow",
  },
  {
    id: "cloud-deployment",
    num: "07",
    title: "Cloud Deployment",
    description: "Deploy applications with confidence using secure, scalable cloud infrastructure optimized for performance, monitoring, and continuous delivery.",
    highlight: "Reliable • Secure • Always Online",
    stack: ["AWS", "Azure", "Docker", "Kubernetes", "Railway", "Vercel"],
    cta: "Deploy to Cloud",
  },
  {
    id: "seo-growth",
    num: "08",
    title: "SEO & Digital Growth",
    description: "Increase visibility, attract qualified traffic, and grow your business with technical SEO, content optimization, and data-driven search strategies.",
    highlight: "Rank Higher. Grow Faster.",
    stack: ["Technical SEO", "Analytics", "Schema", "Core Web Vitals", "GEO", "AI SEO"],
    cta: "Grow Your Business",
  },
];

/* ─── STORY CHAPTER CARD WITH CLEAN SERVICE SHOWCASE UI ─── */
function StoryChapterCard({
  service,
  index,
  total,
  scrollYProgress,
}: {
  service: WebzioService;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const step = 1 / (total - 1); // 7 scroll steps for 8 chapters

  const cCenter = index * step;
  const cPlateauStart = index === 0 ? 0 : cCenter - step * 0.35;
  const cPlateauEnd = index === total - 1 ? 1.0 : cCenter + step * 0.35;

  const thresholdPoints: number[] = [];
  const xRange: string[] = [];
  const yRange: string[] = [];
  const rotateZRange: number[] = [];
  const scaleRange: number[] = [];
  const opacityRange: number[] = [];
  const blurRange: string[] = [];
  const zIndexRange: number[] = [];

  // 1. Far Right (Offscreen)
  if (index >= 2) {
    thresholdPoints.push(Math.max(0, (index - 2) * step));
    xRange.push("110vw");
    yRange.push("12vh");
    rotateZRange.push(6.0);
    scaleRange.push(0.88);
    opacityRange.push(0);
    blurRange.push("20px");
    zIndexRange.push(5);
  }

  // 2. Next Preview Position (Right Edge: x=62vw)
  if (prevPosValid(index)) {
    const prevPos = (index - 1) * step;
    thresholdPoints.push(prevPos);
    xRange.push("62vw");
    yRange.push("5.5vh");
    rotateZRange.push(2.5);
    scaleRange.push(0.91);
    opacityRange.push(0.28);
    blurRange.push("14px");
    zIndexRange.push(40);
  } else if (index === 0) {
    thresholdPoints.push(0);
    xRange.push("0vw");
    yRange.push("0vh");
    rotateZRange.push(0);
    scaleRange.push(1.0);
    opacityRange.push(1.0);
    blurRange.push("0px");
    zIndexRange.push(30);
  }

  // 3. Just Before Center
  if (index > 0) {
    thresholdPoints.push(cCenter - step * 0.05);
    xRange.push("0vw");
    yRange.push("0vh");
    rotateZRange.push(0);
    scaleRange.push(1.0);
    opacityRange.push(1.0);
    blurRange.push("0px");
    zIndexRange.push(40);
  }

  // 4. Active Center Point
  if (index > 0 && index < total - 1) {
    thresholdPoints.push(cCenter);
    xRange.push("0vw");
    yRange.push("0vh");
    rotateZRange.push(0);
    scaleRange.push(1.0);
    opacityRange.push(1.0);
    blurRange.push("0px");
    zIndexRange.push(30);
  }

  // 5. Just After Center
  if (index < total - 1) {
    thresholdPoints.push(cCenter + step * 0.05);
    xRange.push("0vw");
    yRange.push("0vh");
    rotateZRange.push(0);
    scaleRange.push(1.0);
    opacityRange.push(1.0);
    blurRange.push("0px");
    zIndexRange.push(15);
  }

  // 6. Previous Preview Position (Left Edge: x=-62vw)
  if (nextPosValid(index, total)) {
    const nextPos = (index + 1) * step;
    thresholdPoints.push(nextPos);
    xRange.push("-62vw");
    yRange.push("5.5vh");
    rotateZRange.push(-2.5);
    scaleRange.push(0.91);
    opacityRange.push(0.28);
    blurRange.push("14px");
    zIndexRange.push(40);
  } else if (index === total - 1) {
    thresholdPoints.push(1.0);
    xRange.push("0vw");
    yRange.push("0vh");
    rotateZRange.push(0);
    scaleRange.push(1.0);
    opacityRange.push(1.0);
    blurRange.push("0px");
    zIndexRange.push(30);
  }

  // 7. Far Left (Offscreen)
  if (index <= total - 3) {
    thresholdPoints.push(Math.min(1.0, (index + 2) * step));
    xRange.push("-110vw");
    yRange.push("12vh");
    rotateZRange.push(-6.0);
    scaleRange.push(0.88);
    opacityRange.push(0);
    blurRange.push("20px");
    zIndexRange.push(5);
  }

  // Motion value transforms
  const x = useTransform(scrollYProgress, thresholdPoints, xRange);
  const y = useTransform(scrollYProgress, thresholdPoints, yRange);
  const rotateZ = useTransform(scrollYProgress, thresholdPoints, rotateZRange);
  const scale = useTransform(scrollYProgress, thresholdPoints, scaleRange);
  const opacity = useTransform(scrollYProgress, thresholdPoints, opacityRange);
  const blurValue = useTransform(scrollYProgress, thresholdPoints, blurRange);
  const filter = useTransform(blurValue, (b) => `blur(${b})`);
  const zIndex = useTransform(scrollYProgress, thresholdPoints, zIndexRange);

  // Pointer events: Active card is interactive, preview cards are non-interactive
  const pointerEvents = useTransform(opacity, (o) => (o > 0.8 ? "auto" : "none"));

  return (
    <motion.div
      style={{
        x,
        y,
        rotateZ,
        scale,
        opacity,
        filter,
        zIndex,
        pointerEvents,
        willChange: "transform, opacity, filter, z-index",
      }}
      className="absolute w-full max-w-4xl px-4 sm:px-6"
    >
      <div className="w-full rounded-3xl bg-[#FAF8F3] text-[#2D151F] border-2 border-[#2D151F]/15 p-8 sm:p-12 md:p-14 shadow-2xl shadow-[#2D151F]/20 relative overflow-hidden backdrop-blur-xl flex flex-col justify-between gap-8 min-h-[440px] sm:min-h-[480px]">
        
        {/* Top Header Badge */}
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#2D151F]/60 border-b border-[#2D151F]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#C0714A] rounded-full animate-pulse" />
            <span className="font-bold text-[#C0714A]">WEBZIO SERVICE // {service.num}</span>
          </div>
          <span className="font-semibold text-[#2D151F]/50 font-sans text-xs">WEBZIO SOLUTIONS</span>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col gap-6 my-auto">
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-tight text-[#2D151F] leading-[0.95]"
            style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", "Canela", Georgia, serif' }}
          >
            {service.title}
          </h2>

          <p className="text-lg sm:text-xl text-[#2D151F]/80 font-sans font-light leading-relaxed max-w-3xl">
            {service.description}
          </p>

          {/* Highlighted Value Proposition */}
          <div className="inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-5 py-3 rounded-2xl w-fit border border-[#2D151F]/20 shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#C0714A]" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF8F3]">
              {service.highlight}
            </span>
          </div>

          {/* Technology Chips */}
          <div className="flex flex-wrap gap-2 pt-2">
            {service.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] uppercase tracking-wider text-[#2D151F] bg-[#2D151F]/8 border border-[#2D151F]/15 px-3.5 py-1.5 rounded-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action Footer */}
        <div className="flex items-center justify-between border-t border-[#2D151F]/15 pt-5 mt-2">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-4 bg-[#2D151F] text-[#FAF8F3] px-7 py-3.5 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#C0714A] transition-all duration-300 cursor-pointer shadow-md"
          >
            <span>{service.cta}</span>
            <span className="w-6 h-6 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center group-hover:bg-[#2D151F] group-hover:text-[#FAF8F3] transition-colors duration-300 text-xs">
              →
            </span>
          </Link>
          
          <span className="hidden sm:inline-block font-mono text-[10px] text-[#2D151F]/40 uppercase tracking-widest">
            SERVICE DISCIPLINE {service.num} OF 08
          </span>
        </div>

      </div>
    </motion.div>
  );
}

function prevPosValid(index: number) {
  return index > 0;
}

function nextPosValid(index: number, total: number) {
  return index < total - 1;
}

export default function ServicesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.85,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#F4F1EA] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#F4F1EA] relative">
      
      {/* Microscopic Registration Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 select-none opacity-[0.04]">
        <span className="absolute top-6 left-6 font-mono text-[10px] text-[#2D151F]">+ WEBZIO SERVICES STAGE</span>
        <span className="absolute top-6 right-6 font-mono text-[10px] text-[#2D151F]">SPEC-2026 +</span>
        <span className="absolute bottom-6 left-6 font-mono text-[10px] text-[#2D151F]">+ 8 SERVICES CAROUSEL</span>
        <span className="absolute bottom-6 right-6 font-mono text-[10px] text-[#2D151F]">SCALE 1:1 +</span>
      </div>

      {/* ─── Integrated Sculpted Notch Navigation ─── */}
      <nav className="hero-nav fixed top-0 inset-x-0 z-50">
        <div className="hero-nav__notch">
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

          <Link href="/" className="hero-nav__logo" aria-label="Webzio Home">
            <Image src={logoImg} alt="Webzio International" priority className="hero-nav__logo-img" />
          </Link>

          <ul className="hero-nav__links">
            <li><Link href="/#capabilities">Work</Link></li>
            <li><Link href="/services" className="text-[#C0714A]">Services</Link></li>
            <li><Link href="/#ecosystem">Technology</Link></li>
            <li><Link href="/#testimonials">Company</Link></li>
          </ul>

          <Link href="/#contact" className="hero-nav__cta">
            <span>Start Project</span>
            <svg className="hero-nav__cta-arrow" viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <button
            className={`hero-nav__hamburger ${mobileMenuOpen ? "hero-nav__hamburger--open" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
        </div>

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

      {/* ─── INTRO HERO HEADER ─── */}
      <section className="relative z-10 pt-36 md:pt-48 pb-12 px-6 sm:px-12 md:px-16 max-w-6xl mx-auto flex flex-col gap-6 border-b border-[#2D151F]/15">
        <h1
          className="text-6xl sm:text-8xl md:text-9xl font-serif font-light tracking-tight text-[#2D151F] leading-[0.88]"
          style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", "Canela", Georgia, serif' }}
        >
          Our Core Capabilities
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl text-[#2D151F]/80 font-sans font-light leading-relaxed max-w-3xl">
          We engineer high-performance digital systems, custom platforms, and AI architectures built for market leaders. Scroll down to explore our 8 core service disciplines.
        </p>
      </section>

      {/* ─── 850VH PINNED CAROUSEL STAGE ─── */}
      <div ref={targetRef} className="relative h-[850vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center pointer-events-none">
          {WEBZIO_SERVICES.map((service, idx) => (
            <StoryChapterCard
              key={service.id}
              service={service}
              index={idx}
              total={WEBZIO_SERVICES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      {/* ─── FOOTER INVITATION ─── */}
      <footer className="relative z-30 border-t border-[#2D151F]/15 py-16 px-6 sm:px-12 md:px-16 bg-[#2D151F] text-[#FAF8F3] text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            START YOUR NEXT BUILD // WEBZIO ENGINEERING
          </div>

          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-tight text-[#FAF8F3]"
            style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", Georgia, serif' }}
          >
            Ready to Build Your System Architecture?
          </h2>

          <p className="text-base sm:text-lg font-sans text-[#FAF8F3]/75 font-light leading-relaxed max-w-2xl">
            Engage our engineers to design, build, and deploy your next-generation digital product.
          </p>

          <div className="mt-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-4 bg-[#FAF8F3] text-[#2D151F] px-8 py-4 rounded-xl font-mono text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-all duration-300 cursor-pointer shadow-xl"
            >
              <span>START YOUR PROJECT</span>
              <span className="w-6 h-6 rounded-full bg-[#2D151F] text-[#FAF8F3] flex items-center justify-center group-hover:bg-[#FAF8F3] group-hover:text-[#2D151F] transition-colors duration-300">
                →
              </span>
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
