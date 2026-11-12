"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, useVelocity, MotionValue } from "framer-motion";
import Lenis from "lenis";
import InternalNavbar from "@/components/InternalNavbar";
import logoImg from "../../../public/webzio-logo.png";
import "@/components/HeroSection.css";

/* ─────────────────────────────────────────────────────────────
   WEBZIO SERVICES 2.0 — HIGH-EXPRESSION "FLOWER BLOOM" ENGINE
   
   Aesthetics: Apple Vision Pro, Linear.app, VisionOS, Nothing.tech, Stripe Sessions, Awwwards.
   Palette: Drafting Cream (#F4F1EA), Deep Maroon (#2D151F), CAD Rust (#C0714A).
   
   Internal Page Dynamic Island Architecture:
   - Dedicated floating Dynamic Island navigation (<InternalNavbar />) for all internal pages.
   - Deep Maroon body (#2D151F), cream CTA button, subtle backdrop blur, and large border radius pill layout.
   - Smooth entrance spring animation (opacity: 0 -> 1, translateY: -20px -> 0, scale: 0.96 -> 1).
   - Scroll-reactive scale compression (1 -> 0.96) with elevated shadow on scroll down.
   - Active page indicator tag layoutId animation.
   - 100% Preserved: Homepage navigation remains completely untouched inside HeroSection.tsx.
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
  fanX: number;
  fanY: number;
  fanRotate: number;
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
    fanX: -26,
    fanY: -30,
    fanRotate: -1.2,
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
    fanX: 24,
    fanY: -28,
    fanRotate: 1.0,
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
    fanX: -32,
    fanY: -10,
    fanRotate: -0.8,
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
    fanX: -8,
    fanY: -32,
    fanRotate: 0.6,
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
    fanX: 30,
    fanY: -12,
    fanRotate: -0.9,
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
    fanX: -24,
    fanY: 26,
    fanRotate: 0.7,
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
    fanX: -4,
    fanY: 30,
    fanRotate: -0.7,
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
    fanX: 26,
    fanY: 24,
    fanRotate: 0.6,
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

/* ─── MOBILE CARD (max-width: 767px) WITH PREMIUM FAN STACK ─── */
/* ─── MOBILE CARD (max-width: 767px) WITH PINNED REVERSIBLE MOVEMENT STACK ─── */
function MobileScrollCard({
  service,
  index,
  total,
  isAnySelected,
  scrollYProgress,
  onSelect,
}: {
  service: WebzioDeskService;
  index: number;
  total: number;
  isAnySelected: boolean;
  scrollYProgress: MotionValue<number>;
  onSelect: () => void;
}) {
  const numSteps = total - 1; // 7 transitions for 8 cards
  const start = index / numSteps;
  const end = (index + 1) / numSteps;
  const isFinalCard = index === total - 1;

  // Alternate direction: Even indices fly RIGHT (+115%), Odd indices fly LEFT (-115%)
  const flyX = index % 2 === 0 ? "115%" : "-115%";
  const flyRotate = index % 2 === 0 ? 6 : -6;

  const rawX = useTransform(
    scrollYProgress,
    [start, end],
    isFinalCard ? ["0%", "0%"] : ["0%", flyX]
  );
  const rawRotate = useTransform(
    scrollYProgress,
    [start, end],
    isFinalCard ? [index % 2 === 0 ? -2 : 2, index % 2 === 0 ? -2 : 2] : [index % 2 === 0 ? -2 : 2, flyRotate]
  );
  const rawOpacity = useTransform(
    scrollYProgress,
    [start, end - 0.03, end],
    isFinalCard ? [1, 1, 1] : [1, 1, 0]
  );

  const springX = useSpring(rawX, { stiffness: 100, damping: 24 });
  const springRotate = useSpring(rawRotate, { stiffness: 100, damping: 24 });
  const springOpacity = useSpring(rawOpacity, { stiffness: 100, damping: 24 });

  const zIndex = total - index;

  return (
    <motion.div
      onClick={onSelect}
      animate={{
        scale: isAnySelected ? 0.94 : 1.0,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{
        x: isFinalCard ? "0%" : springX,
        rotate: isFinalCard ? (index % 2 === 0 ? -2 : 2) : springRotate,
        opacity: isFinalCard ? 1 : springOpacity,
        zIndex: zIndex,
        willChange: "transform, opacity",
      }}
      className="absolute w-[300px] sm:w-[330px] rounded-3xl bg-[#FAF8F3] text-[#2D151F] border border-[#2D151F]/15 p-6 flex flex-col justify-between gap-5 cursor-pointer select-none shadow-md shadow-[#2D151F]/10"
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
  );
}

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<WebzioDeskService | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const mobileStageRef = useRef<HTMLDivElement>(null);
  const mobileProgress = useMotionValue(0);
  const smoothMobileProgress = useSpring(mobileProgress, { stiffness: 120, damping: 26 });

  const isLockedRef = useRef(false);
  const touchStartYRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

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
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const processScrollDelta = (deltaY: number, e: Event) => {
      if (window.innerWidth >= 768) return;
      if (!mobileStageRef.current) return;

      const rect = mobileStageRef.current.getBoundingClientRect();
      const currentProg = mobileProgress.get();
      const totalCards = DESK_SERVICES.length;
      const numSteps = totalCards - 1; // 7 transitions for 8 cards
      const stepSize = 1 / numSteps;

      // Lock position: stage top positioned neatly ~85px from viewport top (below navbar)
      const targetTop = 85;
      const isNearLockPosition = rect.top <= 160 && rect.top >= 20;

      // Short gesture delta per card transition (approx 140px of gesture)
      const STEP_SWIPE_PX = 140;

      if (!isLockedRef.current) {
        if (deltaY > 0 && currentProg < 1 && isNearLockPosition) {
          isLockedRef.current = true;
          if (lenisRef.current) lenisRef.current.stop();
          const currentScroll = window.scrollY || window.pageYOffset;
          const targetScroll = currentScroll + (rect.top - targetTop);
          window.scrollTo({ top: targetScroll, behavior: "instant" as ScrollBehavior });
        } else if (deltaY < 0 && currentProg > 0 && isNearLockPosition) {
          isLockedRef.current = true;
          if (lenisRef.current) lenisRef.current.stop();
          const currentScroll = window.scrollY || window.pageYOffset;
          const targetScroll = currentScroll + (rect.top - targetTop);
          window.scrollTo({ top: targetScroll, behavior: "instant" as ScrollBehavior });
        }
      }

      if (isLockedRef.current) {
        if (e.cancelable) e.preventDefault();

        // Calculate progress change for this gesture step
        const progressDelta = (deltaY / STEP_SWIPE_PX) * stepSize;
        const nextProgress = Math.max(0, Math.min(1, currentProg + progressDelta));
        const currentStepIndex = Math.round(currentProg * numSteps);

        if (deltaY > 0) {
          // Scrolling down: target is next step index boundary
          const nextTargetStep = Math.min(numSteps, currentStepIndex + 1);
          const targetProgress = nextTargetStep * stepSize;

          if (nextProgress >= targetProgress) {
            // Reached next focused card step! Settle card & IMMEDIATELY RELEASE LOCK
            mobileProgress.set(targetProgress);
            isLockedRef.current = false;
            if (lenisRef.current) lenisRef.current.start();
          } else {
            mobileProgress.set(nextProgress);
          }
        } else if (deltaY < 0) {
          // Scrolling up: target is previous step index boundary
          const prevTargetStep = Math.max(0, currentStepIndex - 1);
          const targetProgress = prevTargetStep * stepSize;

          if (nextProgress <= targetProgress) {
            // Reached previous focused card step! Settle card & IMMEDIATELY RELEASE LOCK
            mobileProgress.set(targetProgress);
            isLockedRef.current = false;
            if (lenisRef.current) lenisRef.current.start();
          } else {
            mobileProgress.set(nextProgress);
          }
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const currentY = e.touches[0].clientY;
        const deltaY = touchStartYRef.current - currentY;
        touchStartYRef.current = currentY;
        processScrollDelta(deltaY, e);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      processScrollDelta(e.deltaY, e);
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [mobileProgress]);

  return (
    <div className="bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#F4F3DC] relative min-h-screen overflow-x-hidden">

      {/* Microscopic Registration Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 select-none opacity-[0.03]">
        <span className="absolute top-6 left-6 font-mono text-[10px] text-[#2D151F]">++ HIGH EXPRESSION BLOOM ENGINE</span>
        <span className="absolute top-6 right-6 font-mono text-[10px] text-[#2D151F]">SPEC-2026 +</span>
        <span className="absolute bottom-6 left-6 font-mono text-[10px] text-[#2D151F]">SCALE 1:1 +</span>
      </div>

      {/* ─── Dedicated Internal Floating Dynamic Island Navigation ─── */}
      <InternalNavbar active="services" />

      {/* ─── INTRO HERO HEADER ─── */}
      <section className="relative z-10 pt-28 sm:pt-36 md:pt-44 pb-2 sm:pb-4 px-6 sm:px-12 max-w-6xl mx-auto flex flex-col gap-3 sm:gap-5 text-center items-center">

        <h1 className="font-sans text-4xl sm:text-7xl md:text-8xl font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.04] text-center">
          Our Services
        </h1>

        <p className="font-sans text-base sm:text-lg text-[#2D151F]/75 font-normal leading-relaxed max-w-2xl text-center">
          An organic collection of physical service documents laid out on an engineering drafting desk. Select any sheet to inspect full deliverables.
        </p>
      </section>

      {/* ─── CARD STAGES ─── */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-28 pt-0 sm:pt-4">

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

        {/* Mobile Interactive Scroll-Locked Stack Stage (max-width: 767px) */}
        <div ref={mobileStageRef} className="md:hidden relative w-full my-4 flex justify-center items-center px-4">
          <div className="relative w-full max-w-[320px] sm:max-w-[340px] h-[440px] flex items-center justify-center">
            {DESK_SERVICES.map((service, index) => (
              <MobileScrollCard
                key={service.id}
                service={service}
                index={index}
                total={DESK_SERVICES.length}
                isAnySelected={selectedService !== null}
                scrollYProgress={smoothMobileProgress}
                onSelect={() => setSelectedService(service)}
              />
            ))}
          </div>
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
                  <span className="font-mono text-xs uppercase tracking-wider text-[#2D151F]/50 font-bold">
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
                  <span className="font-mono text-xs uppercase tracking-wider text-[#2D151F]/50 font-bold">
                    PERFECT FOR
                  </span>
                  <p className="text-sm sm:text-base text-[#2D151F]/80 font-sans font-light leading-relaxed">
                    {selectedService.perfectFor}
                  </p>
                </div>
              </div>

              {/* Primary CTA Button & Dedicated Page Link */}
              <div className="pt-2 border-t border-[#2D151F]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  href={
                    selectedService.id === "ai-solutions"
                      ? "/services/ai-development"
                      : selectedService.id === "saas-development"
                      ? "/services/saas-development"
                      : selectedService.id === "custom-software"
                      ? "/services/software-development"
                      : selectedService.id === "website-development"
                      ? "/services/web-development"
                      : selectedService.id === "erp-solutions"
                      ? "/services/erp-solutions"
                      : selectedService.id === "business-automation"
                      ? "/services/business-automation"
                      : selectedService.id === "cloud-deployment"
                      ? "/services/cloud-deployment"
                      : "/services/web-development"
                  }
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#C0714A] hover:underline"
                >
                  <span>Explore {selectedService.title} Guide &amp; Tech Stack</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/contact"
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

      {/* ─── CRAWLABLE ARCHITECTURAL DIRECTORY ─── */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 sm:px-12 py-16 border-t border-[#2D151F]/10">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#2D151F]/10 pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-semibold">
              ENGINEERING PRACTICE DIRECTORY
            </span>
            <span className="font-mono text-[10px] text-[#2D151F]/50">
              07 SPECIALIZED DISCIPLINES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {[
              {
                title: "Web Development",
                href: "/services/web-development",
                tagline: "High-performance websites & custom web applications",
                desc: "Engineered with Next.js, React, and TypeScript for sub-second load times and exceptional conversion rates.",
              },
              {
                title: "Custom Software Development",
                href: "/services/software-development",
                tagline: "Bespoke business platforms & enterprise APIs",
                desc: "Tailored software architectures, database engineering, and legacy systems modernization.",
              },
              {
                title: "AI Solutions & Development",
                href: "/services/ai-development",
                tagline: "Autonomous AI agents, RAG & predictive models",
                desc: "Grounded AI pipelines that automate complex business workflows and data extraction.",
              },
              {
                title: "SaaS Development",
                href: "/services/saas-development",
                tagline: "Multi-tenant cloud products & subscription platforms",
                desc: "Scalable SaaS foundations with tenant isolation, automated billing, and user management.",
              },
              {
                title: "ERP Solutions",
                href: "/services/erp-solutions",
                tagline: "Custom operations & manufacturing ERP systems",
                desc: "Unified platforms connecting inventory, production lines, distributor ledgers, and accounts.",
              },
              {
                title: "Business Automation",
                href: "/services/business-automation",
                tagline: "Workflow pipelines & API integrations",
                desc: "Eliminating manual data transfer with real-time webhooks, sync pipelines, and event architecture.",
              },
              {
                title: "Cloud Deployment",
                href: "/services/cloud-deployment",
                tagline: "DevOps infrastructure & auto-scaling environments",
                desc: "Zero-downtime CI/CD pipelines, containerization on AWS & Docker, and 24/7 uptime monitoring.",
              },
            ].map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="group p-6 rounded-2xl bg-[#FAF8F3] border border-[#2D151F]/10 hover:border-[#C0714A]/40 transition-all duration-300 flex flex-col justify-between gap-3 shadow-sm hover:shadow-md"
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-xl font-medium text-[#2D151F] group-hover:text-[#C0714A] transition-colors flex items-center justify-between">
                    <span>{item.title}</span>
                    <span className="text-xs transition-transform group-hover:translate-x-1">→</span>
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C0714A] font-semibold">
                    {item.tagline}
                  </span>
                  <p className="font-sans text-xs text-[#2D151F]/70 leading-relaxed pt-1">
                    {item.desc}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#2D151F]/50 group-hover:text-[#2D151F] font-semibold pt-2 border-t border-[#2D151F]/5">
                  VIEW FULL PRACTICE // →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
              href="/contact"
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
