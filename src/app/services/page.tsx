"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, useVelocity, MotionValue } from "framer-motion";
import Lenis from "lenis";
import logoImg from "../../../public/webzio-logo.png";
import "@/components/HeroSection.css";

/* ─────────────────────────────────────────────────────────────
   WEBZIO SERVICES 2.0 — HIGH-EXPRACTION "FLOWER BLOOM" ENGINE
   
   Aesthetics: Apple Vision Pro, Linear.app, VisionOS, Nothing.tech, Stripe Sessions, Awwwards.
   Palette: Drafting Cream (#F4F1EA), Deep Maroon (#2D151F), CAD Rust (#C0714A).
   
   Mobile Apple Wallet Architecture:
   - Mobile Breakpoint: max-width: 767px (lg:hidden grid fallback replaced with premium wallet deck).
   - Apple Wallet Card Deck: Sticky pile layout where cards stack with calculated vertical offsets (top: 120px + index * 28px).
   - Scroll-Driven Compression: cards compress and scale subtly (0.95 -> 1.0) and straighten rotation (±2° -> ±0.5°) as they move up.
   - Reduced mobile Hero: Heading 52px, line-height 0.95, description 18px leading 1.7 max-width 320px, 48px spacing below hero.
   - 100% Preserved: Desktop (768px+) scatter composition, GPU flower bloom, hover animations, and card layouts are completely untouched.
   ───────────────────────────────────────────────────────────── */

export interface WebzioDeskService {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  perfectFor: string;
  stack: string[];
  cta: string;
  accentColor: string;
  deskRotation: number;
  deskTop: string;
  deskLeft: string;
  deskZIndex: number;
  nudgeX: number;
  nudgeY: number;
  bloomX: number;
  bloomY: number;
  bloomRotate: number;
  iconType: "ai" | "cloud" | "backend" | "mobile" | "commerce" | "automation" | "erp" | "brand";
}

const DESK_SERVICES: WebzioDeskService[] = [
  {
    id: "ai-solutions",
    num: "01",
    title: "AI Solutions",
    tagline: "Automate • Predict • Scale",
    description: "Build intelligent AI solutions that automate repetitive work, improve customer experiences, and help your business make smarter decisions with confidence.",
    capabilities: ["AI Chatbots", "Custom AI Apps"],
    deliverables: [
      "AI Chatbots & Virtual Assistants",
      "Workflow & Task Automation",
      "Custom AI Applications & Models",
      "Document & Data Intelligence",
      "Recommendation Systems",
      "Enterprise AI Integrations",
    ],
    perfectFor: "Ideal for businesses looking to reduce manual workload, improve operational efficiency, and scale using cutting-edge AI.",
    stack: ["OpenAI", "LangChain", "Python", "RAG"],
    cta: "Build Your AI Solution",
    accentColor: "#C0714A",
    deskRotation: -4.2,
    deskTop: "4%",
    deskLeft: "26%",
    deskZIndex: 8,
    nudgeX: -16,
    nudgeY: -12,
    bloomX: -36,
    bloomY: -44,
    bloomRotate: -0.8,
    iconType: "ai",
  },
  {
    id: "saas-development",
    num: "02",
    title: "SaaS Development",
    tagline: "Cloud-Native • Multi-Tenant • Secure",
    description: "Launch scalable cloud platforms with secure architecture, automated subscription billing, multi-tenancy, and high-performance infrastructure built for rapid growth.",
    capabilities: ["Multi-Tenant Platforms", "Subscription Systems"],
    deliverables: [
      "Multi-Tenant Platforms",
      "Subscription & Billing Systems",
      "Cloud-Native Infrastructure",
      "User & Role Management",
      "API & Webhook Integrations",
      "Real-Time Analytics Dashboards",
    ],
    perfectFor: "Ideal for founders and enterprises building scalable subscription products that need to go to market quickly and reliably.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    cta: "Build Your SaaS",
    accentColor: "#38BDF8",
    deskRotation: 5.8,
    deskTop: "5%",
    deskLeft: "55%",
    deskZIndex: 7,
    nudgeX: 18,
    nudgeY: -10,
    bloomX: 32,
    bloomY: -40,
    bloomRotate: 0.9,
    iconType: "cloud",
  },
  {
    id: "custom-software",
    num: "03",
    title: "Custom Software",
    tagline: "Built Around Your Business",
    description: "Every business is unique. We engineer tailored software solutions that streamline your operations, solve complex challenges, and grow alongside your organization.",
    capabilities: ["Tailored Systems", "API Architecture"],
    deliverables: [
      "Tailored Business Systems",
      "Legacy Software Modernization",
      "High-Performance APIs",
      "Operational Workflow Tools",
      "Database & Data Architecture",
      "Enterprise Security Standards",
    ],
    perfectFor: "Ideal for companies with specialized workflows that outgrow off-the-shelf software and require a custom-built solution.",
    stack: ["React", ".NET", "Node.js", "PostgreSQL"],
    cta: "Start Your Project",
    accentColor: "#818CF8",
    deskRotation: -3.5,
    deskTop: "22%",
    deskLeft: "5%",
    deskZIndex: 6,
    nudgeX: -20,
    nudgeY: 6,
    bloomX: -46,
    bloomY: -16,
    bloomRotate: -0.7,
    iconType: "backend",
  },
  {
    id: "website-development",
    num: "04",
    title: "Website Development",
    tagline: "Fast • Responsive • Conversion Focused",
    description: "Create fast, modern, SEO-ready websites that build instant trust, capture qualified leads, and convert visitors into long-term customers with premium user experiences.",
    capabilities: ["Business Websites", "Landing Pages"],
    deliverables: [
      "High-Converting Web Design",
      "Lightning-Fast Performance",
      "Mobile-Optimized Layouts",
      "Custom CMS Integration",
      "Lead Generation Features",
      "Search Engine Optimization",
    ],
    perfectFor: "Ideal for brands looking to establish a world-class digital presence that turns website traffic into measurable revenue.",
    stack: ["Next.js", "React", "Tailwind", "Vercel"],
    cta: "Build Your Website",
    accentColor: "#34D399",
    deskRotation: 2.8,
    deskTop: "24%",
    deskLeft: "33%",
    deskZIndex: 12,
    nudgeX: -8,
    nudgeY: -14,
    bloomX: -16,
    bloomY: -32,
    bloomRotate: 0.6,
    iconType: "mobile",
  },
  {
    id: "erp-solutions",
    num: "05",
    title: "ERP Solutions",
    tagline: "One Platform. Complete Control.",
    description: "Digitize your operations with custom ERP systems that unify inventory, finance, HR, sales, and business intelligence into one seamless platform.",
    capabilities: ["Inventory Management", "Manufacturing ERP"],
    deliverables: [
      "Centralized Business Hubs",
      "Real-Time Inventory Tracking",
      "Financial & Sales Dashboards",
      "HR & Employee Management",
      "Automated Business Reporting",
      "Multi-Location Synchronization",
    ],
    perfectFor: "Ideal for growing businesses and enterprise operations seeking total visibility and control over their entire organization.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Docker"],
    cta: "Explore ERP Solutions",
    accentColor: "#F59E0B",
    deskRotation: -5.8,
    deskTop: "26%",
    deskLeft: "63%",
    deskZIndex: 9,
    nudgeX: 20,
    nudgeY: 8,
    bloomX: 42,
    bloomY: -20,
    bloomRotate: -0.9,
    iconType: "erp",
  },
  {
    id: "business-automation",
    num: "06",
    title: "Business Automation",
    tagline: "Automate Everything That Repeats",
    description: "Replace repetitive manual work with automated workflows that save hundreds of employee hours, reduce operational costs, and improve accuracy across your organization.",
    capabilities: ["Workflow Automation", "API Integrations"],
    deliverables: [
      "Automated Business Workflows",
      "Software & API Integrations",
      "Data & File Synchronization",
      "Email & Notification Triggers",
      "Document Processing Pipelines",
      "Real-Time Error Monitoring",
    ],
    perfectFor: "Ideal for teams wasting valuable time on repetitive data entry, manual follow-ups, and disconnected software tools.",
    stack: ["n8n", "Python", "Node.js", "Webhooks"],
    cta: "Automate Your Workflow",
    accentColor: "#A78BFA",
    deskRotation: 4.2,
    deskTop: "50%",
    deskLeft: "12%",
    deskZIndex: 5,
    nudgeX: -18,
    nudgeY: 16,
    bloomX: -38,
    bloomY: 36,
    bloomRotate: 0.8,
    iconType: "automation",
  },
  {
    id: "cloud-deployment",
    num: "07",
    title: "Cloud Deployment",
    tagline: "Reliable • Secure • Always Online",
    description: "Deploy applications with confidence using secure, scalable cloud infrastructure optimized for performance, 24/7 monitoring, and continuous delivery.",
    capabilities: ["Secure Hosting", "CI/CD Pipelines"],
    deliverables: [
      "Cloud Migration & Setup",
      "Automated Deployment Pipelines",
      "High-Availability Infrastructure",
      "Performance & Speed Optimization",
      "24/7 Server Monitoring",
      "Automated Security & Backups",
    ],
    perfectFor: "Ideal for growing applications that require reliable server infrastructure, instant scalability, and zero downtime.",
    stack: ["AWS", "Azure", "Docker", "Kubernetes"],
    cta: "Deploy to Cloud",
    accentColor: "#FB7185",
    deskRotation: -2.8,
    deskTop: "48%",
    deskLeft: "40%",
    deskZIndex: 11,
    nudgeX: 6,
    nudgeY: 18,
    bloomX: -4,
    bloomY: 38,
    bloomRotate: -0.6,
    iconType: "brand",
  },
  {
    id: "seo-growth",
    num: "08",
    title: "SEO & Digital Growth",
    tagline: "Rank Higher. Grow Faster.",
    description: "Increase organic visibility, attract qualified traffic, and grow your business with technical SEO, content optimization, and data-driven search strategies.",
    capabilities: ["Technical SEO", "Search Visibility"],
    deliverables: [
      "Technical SEO Audits",
      "Search Intent Optimization",
      "Generative AI Search (GEO)",
      "Core Web Vitals Speed",
      "Structured Schema Integration",
      "Organic Keyword Growth Strategy",
    ],
    perfectFor: "Ideal for businesses aiming to dominate search rankings, outpace competitors, and generate consistent inbound leads.",
    stack: ["Technical SEO", "Analytics", "Schema", "GEO"],
    cta: "Grow Your Business",
    accentColor: "#FBBF24",
    deskRotation: 3.2,
    deskTop: "46%",
    deskLeft: "66%",
    deskZIndex: 10,
    nudgeX: 22,
    nudgeY: 12,
    bloomX: 38,
    bloomY: 32,
    bloomRotate: 0.8,
    iconType: "commerce",
  },
];

/* ─── VECTOR SERVICE ICONS ─── */
function ServiceIcon({ type, color }: { type: WebzioDeskService["iconType"]; color: string }) {
  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center border backdrop-blur-md transition-colors duration-300 select-none shrink-0"
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}40`,
        color: color,
      }}
    >
      {type === "ai" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
      {type === "cloud" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M17.5 19H9a7 7 0 116.71-9h1.79a4.5 4.5 0 110 9z" />
        </svg>
      )}
      {type === "backend" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="2" y="3" width="20" height="6" rx="2" />
          <rect x="2" y="15" width="20" height="6" rx="2" />
          <path d="M6 6h.01M6 18h.01M12 9v6" />
        </svg>
      )}
      {type === "mobile" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="5" y="2" width="14" height="20" rx="3" />
          <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" />
        </svg>
      )}
      {type === "commerce" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
      )}
      {type === "automation" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      )}
      {type === "erp" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      )}
      {type === "brand" && (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )}
    </div>
  );
}

/* ─── DESKTOP CARD (768px+) WITH SCROLL TRANSFORM CONTROLLER ─── */
function DesktopServiceCard({
  service,
  isSelected,
  isAnySelected,
  scrollYProgress,
  onSelect,
}: {
  service: WebzioDeskService;
  isSelected: boolean;
  isAnySelected: boolean;
  scrollYProgress: MotionValue<number>;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 120, damping: 20 });
  const velocityMultiplier = useTransform(smoothVelocity, [-2, 0, 2], [1.25, 1.0, 1.25]);

  const depthFactor = 0.40 + (service.deskZIndex / 12) * 0.60;
  const bloomFactor = useTransform(scrollYProgress, [0.12, 0.5, 0.88], [0, 1, 0]);

  const rawX = useTransform([bloomFactor, velocityMultiplier], ([bf, vm]) => (bf as number) * (vm as number) * service.bloomX * depthFactor);
  const rawY = useTransform([bloomFactor, velocityMultiplier], ([bf, vm]) => (bf as number) * (vm as number) * service.bloomY * depthFactor);
  const rawRotate = useTransform([bloomFactor, velocityMultiplier], ([bf, vm]) => (bf as number) * (vm as number) * service.bloomRotate * depthFactor);
  const rawScale = useTransform(bloomFactor, [0, 1], [1.0, 1.018]);

  const springX = useSpring(rawX, { stiffness: 90, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 90, damping: 28 });
  const springRotate = useSpring(rawRotate, { stiffness: 90, damping: 28 });
  const springScale = useSpring(rawScale, { stiffness: 90, damping: 28 });

  const activeNudgeX = isAnySelected && !isSelected ? service.nudgeX : 0;
  const activeNudgeY = isAnySelected && !isSelected ? service.nudgeY : 0;

  const transformX = useTransform(springX, (val) => (isAnySelected ? activeNudgeX : val + activeNudgeX));
  const transformY = useTransform(springY, (val) => (isAnySelected ? activeNudgeY : val + activeNudgeY));
  const transformRotate = useTransform(springRotate, (val) => (isSelected ? 0 : service.deskRotation + (isAnySelected ? 0 : val)));
  const transformScale = useTransform(springScale, (val) => (isSelected ? 1.02 : isAnySelected ? 0.94 : val));

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isSelected) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = (e.clientX - rect.left - width / 2) / width;
    const y = (e.clientY - rect.top - height / 2) / height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      initial={false}
      animate={{
        opacity: isSelected ? 0 : isAnySelected ? 0.30 : 1.0,
        filter: isAnySelected && !isSelected ? "blur(8px)" : "blur(0px)",
        zIndex: isSelected ? 100 : service.deskZIndex,
      }}
      whileHover={
        !isAnySelected
          ? {
              y: -16,
              scale: 1.03,
              zIndex: 50,
              transition: { type: "spring", stiffness: 320, damping: 20 },
            }
          : undefined
      }
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{
        x: transformX,
        y: transformY,
        rotate: transformRotate,
        scale: transformScale,
        rotateX: isSelected ? 0 : rotateX,
        rotateY: isSelected ? 0 : rotateY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className="relative lg:absolute w-full lg:w-[350px] rounded-3xl bg-[#FAF8F3] text-[#2D151F] border border-[#2D151F]/15 p-7 sm:p-8 flex flex-col justify-between gap-6 cursor-pointer select-none shadow-xl hover:shadow-2xl hover:shadow-[#2D151F]/20 transition-shadow duration-300"
    >
      <div
        className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-40 transition-opacity duration-300"
        style={{ backgroundColor: service.accentColor }}
      />
      <div className="flex items-center justify-between">
        <ServiceIcon type={service.iconType} color={service.accentColor} />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#2D151F]/40 font-semibold">
          SERVICE // {service.num}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3
          className="text-2xl sm:text-3xl font-serif font-light text-[#2D151F] tracking-tight leading-tight"
          style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", Georgia, serif' }}
        >
          {service.title}
        </h3>
        <p className="font-mono text-[11px] text-[#C0714A] font-semibold uppercase tracking-wider">
          {service.tagline}
        </p>
      </div>
      <div className="flex flex-col gap-1.5 py-0.5">
        {service.capabilities.map((cap, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs font-sans text-[#2D151F]/80">
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: service.accentColor }} />
            <span className="font-medium tracking-tight">{cap}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-[#2D151F]/10 font-mono text-[10px] uppercase tracking-widest text-[#2D151F]/60 font-bold group">
        <span>EXPLORE SERVICE</span>
        <span className="text-[#C0714A] group-hover:translate-x-1 transition-transform duration-200">
          INSPECT →
        </span>
      </div>
    </motion.div>
  );
}

/* ─── MOBILE CARD (max-width: 767px) WITH APPLE WALLET STACK EXPERIENCES ─── */
function MobileWalletCard({
  service,
  index,
  onSelect,
}: {
  service: WebzioDeskService;
  index: number;
  onSelect: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll relative to the individual card viewport entry
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  // Scroll compression: scales card from 0.95 -> 1.0 and settles rotation angle
  const scale = useTransform(scrollYProgress, [0.5, 0.95], [0.95, 1.0]);
  const rotate = useTransform(scrollYProgress, [0.5, 0.95], [service.deskRotation * 0.4, service.deskRotation * 0.15]);

  const springScale = useSpring(scale, { stiffness: 100, damping: 24 });
  const springRotate = useSpring(rotate, { stiffness: 100, damping: 24 });

  // Calculated top offset for overlapping Wallet Pass stacks
  const topStickyOffset = 120 + index * 28;

  return (
    <div
      ref={containerRef}
      className="sticky w-full"
      style={{
        top: `${topStickyOffset}px`,
        zIndex: index + 1,
        willChange: "transform",
      }}
    >
      <motion.div
        onClick={onSelect}
        style={{
          scale: springScale,
          rotate: springRotate,
          transformStyle: "preserve-3d",
        }}
        className="w-full rounded-[28px] bg-[#FAF8F3] text-[#2D151F] border border-[#2D151F]/15 p-6 flex flex-col justify-between gap-5 cursor-pointer select-none shadow-xl transition-shadow duration-300"
      >
        <div
          className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-40"
          style={{ backgroundColor: service.accentColor }}
        />
        <div className="flex items-center justify-between">
          <ServiceIcon type={service.iconType} color={service.accentColor} />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#2D151F]/40 font-semibold">
            SERVICE // {service.num}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-2xl font-serif font-light text-[#2D151F] tracking-tight leading-snug">
            {service.title}
          </h3>
          <p className="font-mono text-[10px] text-[#C0714A] font-semibold uppercase tracking-wider">
            {service.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          {service.capabilities.map((cap, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs font-sans text-[#2D151F]/80">
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: service.accentColor }} />
              <span>{cap}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-2.5 border-t border-[#2D151F]/10 font-mono text-[10px] uppercase tracking-widest text-[#2D151F]/60 font-bold">
          <span>EXPLORE SERVICE</span>
          <span className="text-[#C0714A]">INSPECT →</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServicesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<WebzioDeskService | null>(null);
  
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedService(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    // Smooth scroll setup
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      syncTouch: false,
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
    <div className="bg-[#F4F1EA] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#F4F1EA] relative min-h-screen overflow-x-hidden">
      
      {/* Microscopic Registration Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 select-none opacity-[0.03]">
        <span className="absolute top-6 left-6 font-mono text-[10px] text-[#2D151F]">+ HIGH EXPRESSION BLOOM ENGINE</span>
        <span className="absolute top-6 right-6 font-mono text-[10px] text-[#2D151F]">SPEC-2026 +</span>
        <span className="absolute bottom-6 left-6 font-mono text-[10px] text-[#2D151F]">SCALE 1:1 +</span>
      </div>

      {/* ─── Notch Navigation ─── */}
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
      <section className="relative z-10 pt-36 md:pt-44 pb-8 px-6 sm:px-12 max-w-6xl mx-auto flex flex-col gap-5 text-center items-center">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[#C0714A] font-semibold">
          <span className="w-2.5 h-2.5 bg-[#C0714A] rounded-full animate-pulse" />
          <span>HANDCRAFTED DRAFTING DESK // 8 SERVICES</span>
        </div>

        <h1
          className="text-[52px] sm:text-8xl md:text-9xl font-serif font-light tracking-tight text-[#2D151F] leading-[0.95] sm:leading-[0.88] text-center"
          style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", "Canela", Georgia, serif' }}
        >
          Our Services
        </h1>

        <p className="text-[18px] sm:text-xl md:text-2xl leading-[1.7] sm:leading-relaxed text-[#2D151F]/80 font-sans font-light max-w-[320px] sm:max-w-2xl text-center">
          An organic collection of physical service documents laid out on an engineering drafting desk. Select any sheet to inspect full deliverables.
        </p>
      </section>

      {/* ─── CARD STAGES ─── */}
      {/* Spacer between Hero and Cards is 48px on mobile */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-28 pt-12 sm:pt-4">
        
        {/* Desktop / Tablet Absolute Stage (768px+) */}
        <div ref={stageRef} className="hidden md:block relative h-[760px] w-full">
          {DESK_SERVICES.map((service) => (
            <div
              key={service.id}
              style={{
                position: "absolute",
                top: service.deskTop,
                left: service.deskLeft,
              }}
            >
              <DesktopServiceCard
                service={service}
                isSelected={selectedService?.id === service.id}
                isAnySelected={selectedService !== null}
                scrollYProgress={scrollYProgress}
                onSelect={() => setSelectedService(service)}
              />
            </div>
          ))}
        </div>

        {/* Mobile Apple Wallet Stack Stage (max-width: 767px) */}
        <div className="md:hidden flex flex-col gap-28 px-4 relative max-w-sm mx-auto">
          {DESK_SERVICES.map((service, index) => (
            <MobileWalletCard
              key={service.id}
              service={service}
              index={index}
              onSelect={() => setSelectedService(service)}
            />
          ))}
        </div>

      </main>

      {/* ─── MINIMAL APPLE-STYLE EXPANDED SERVICE CARD ─── */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 select-none">
            {/* Soft Ambient Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#2D151F]/35 backdrop-blur-md cursor-pointer"
            />

            {/* Minimal Expanded Card Container */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0.8, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-3xl bg-[#FAF8F3] text-[#2D151F] rounded-3xl border border-[#2D151F]/20 p-8 sm:p-10 md:p-12 shadow-2xl shadow-[#2D151F]/30 overflow-hidden backdrop-blur-2xl z-10 flex flex-col justify-between gap-6"
            >
              {/* Accent Edge Glow Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5"
                style={{ backgroundColor: selectedService.accentColor }}
              />

              {/* Top Navigation Strip */}
              <div className="flex items-center justify-between border-b border-[#2D151F]/15 pb-4">
                <div className="flex items-center gap-3">
                  <ServiceIcon type={selectedService.iconType} color={selectedService.accentColor} />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-semibold">
                    WEBZIO SERVICE
                  </span>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  aria-label="Close Service Card"
                  className="font-mono text-[11px] uppercase tracking-widest text-[#2D151F]/70 bg-[#2D151F]/5 border border-[#2D151F]/15 px-3.5 py-1.5 rounded-xl hover:bg-[#2D151F] hover:text-[#FAF8F3] transition-colors duration-200 flex items-center gap-2 cursor-pointer font-bold"
                >
                  <span>CLOSE (ESC)</span>
                  <span className="font-sans text-xs">✕</span>
                </button>
              </div>

              {/* Main Content (Fits inside Viewport without scrolling) */}
              <div className="flex flex-col gap-5">
                {/* Large Service Title */}
                <h2
                  className="text-4xl sm:text-5xl md:text-6xl font-serif font-light tracking-tight text-[#2D151F] leading-tight"
                  style={{ fontFamily: '"Cormorant Garamond", "Instrument Serif", "Canela", Georgia, serif' }}
                >
                  {selectedService.title}
                </h2>

                {/* Short Premium Description */}
                <p className="text-base sm:text-lg text-[#2D151F]/80 font-sans font-light leading-relaxed">
                  {selectedService.description}
                </p>

                {/* What We Deliver - Clean 2-Column Checklist */}
                <div className="flex flex-col gap-2.5 pt-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#2D151F]/50 font-bold">
                    WHAT WE DELIVER
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedService.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm sm:text-base font-sans text-[#2D151F]/90">
                        <span className="text-[#C0714A] font-bold text-base">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perfect For */}
                <div className="flex flex-col gap-1 pt-1">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#2D151F]/50 font-bold">
                    PERFECT FOR
                  </span>
                  <p className="text-sm sm:text-base text-[#2D151F]/80 font-sans font-light leading-relaxed">
                    {selectedService.perfectFor}
                  </p>
                </div>
              </div>

              {/* Primary CTA Button */}
              <div className="pt-2 border-t border-[#2D151F]/15 flex items-center justify-between">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-4 bg-[#2D151F] text-[#FAF8F3] px-8 py-3.5 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#C0714A] transition-all duration-300 cursor-pointer shadow-md"
                >
                  <span>{selectedService.cta}</span>
                  <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center group-hover:bg-[#2D151F] group-hover:text-[#FAF8F3] transition-colors duration-300 text-xs">
                    →
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
