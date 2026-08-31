"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import InternalNavbar from "@/components/InternalNavbar";
import Lenis from "lenis";

// Safe Image Component with Branded Water Industry Fallback
function SafeImage({
  src,
  alt,
  fill,
  className,
  priority,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`bg-gradient-to-br from-[#2D151F] via-[#3D1D2B] to-[#1F0E15] text-[#FAF8F3] flex flex-col items-center justify-center p-6 text-center select-none ${
          fill ? "absolute inset-0" : "w-full h-full"
        }`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C0714A]/40 flex items-center justify-center mb-3 bg-[#C0714A]/10">
          <span className="w-3 h-3 rounded-full bg-[#C0714A] animate-ping" />
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-bold">
          AQUZIO MANUFACTURING SYSTEM
        </span>
        <span className="font-sans text-sm text-[#FAF8F3]/70 font-light mt-1 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      onError={() => setError(true)}
      className={className}
    />
  );
}

export default function AquzioPage() {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number>(0);
  const [dayTimeStep, setDayTimeStep] = useState<number>(0);

  const featureSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

  const journeySteps = [
    { num: "01", title: "RAW WATER", desc: "TDS & Filter Checks" },
    { num: "02", title: "PRODUCTION", desc: "Jar & Bottle Filling" },
    { num: "03", title: "STOCK", desc: "Material & Finished Stock" },
    { num: "04", title: "SALES", desc: "Orders & Billing" },
    { num: "05", title: "DISTRIBUTORS", desc: "Orders & Account Balance" },
    { num: "06", title: "CUSTOMERS", desc: "Sales & Payment History" },
    { num: "07", title: "JAR RETURN", desc: "Returned & Damaged Jars" },
  ];

  const dayTimeline = [
    {
      time: "07:30",
      title: "MORNING OVERVIEW",
      desc: "Check today's production targets, warehouse stock, and distributor dispatch orders before the plant starts.",
      tag: "PLANT OPENING",
    },
    {
      time: "10:00",
      title: "PRODUCTION LOGGING",
      desc: "Your team records morning production runs, packed 20L jars, and batch details directly on the shop floor.",
      tag: "BOTTLING RUN",
    },
    {
      time: "13:00",
      title: "DISTRIBUTOR ALLOCATION",
      desc: "Orders dispatch to distributors. Product movements, empty jar returns, and distributor balances are logged.",
      tag: "DISTRIBUTORS",
    },
    {
      time: "16:00",
      title: "SALES & COLLECTIONS",
      desc: "Customer transactions are confirmed. Daily sales cash, UPI payments, and customer jar balances sync in real time.",
      tag: "COLLECTIONS",
    },
    {
      time: "19:00",
      title: "END OF DAY INSIGHTS",
      desc: "Review what was produced, sold, returned, and remaining stock. No late-night Excel reconciliation needed.",
      tag: "DAY CLOSING",
    },
  ];

  const features = [
    {
      num: "01",
      id: "production",
      title: "PRODUCTION",
      tagline: "Know what your plant is producing.",
      desc: "Track daily production runs, 20L jar filling lines, bottle packaging, and finished stock moving into warehouse storage.",
      img: "/images/aquzio/aquzio_production_line_1786548730407.png",
      badge: "Shop Floor & Bottling Lines",
      objectPos: "object-center",
      metrics: [
        { label: "Daily Output", val: "14,250 Units" },
        { label: "Filling Efficiency", val: "99.4%" },
        { label: "Finished Stock", val: "8,900 Jars" },
      ],
    },
    {
      num: "02",
      id: "stock",
      title: "STOCK CONTROL",
      tagline: "Know what you have. Know what you need.",
      desc: "Real-time visibility over raw materials, RO water filters, caps, labels, shrink wraps, and 20L jar inventory.",
      img: "/images/aquzio/aquzio_water_stock_1786548987626.png",
      badge: "Inventory & Raw Materials",
      objectPos: "object-center",
      metrics: [
        { label: "Jar Caps Stock", val: "45,000 Pcs" },
        { label: "Filter Health", val: "Good (92%)" },
        { label: "Raw Water Tank", val: "40,000 Liters" },
      ],
    },
    {
      num: "03",
      id: "sales",
      title: "SALES & BILLING",
      tagline: "Keep orders, billing and payments together.",
      desc: "Generate tax-compliant invoices, track retail accounts, hotel supplies, corporate monthly billing, and cash/online receipts.",
      img: "/images/aquzio/aquzio_sales_billing_1786549092853.png",
      badge: "Invoicing & Payment Ledger",
      objectPos: "object-center",
      metrics: [
        { label: "Today's Billing", val: "₹1,84,500" },
        { label: "Collections Recvd", val: "88%" },
        { label: "Pending Accounts", val: "14 Accounts" },
      ],
    },
    {
      num: "04",
      id: "distributor",
      title: "DISTRIBUTOR MANAGEMENT",
      tagline: "Keep your distributor network organized.",
      desc: "Manage distributor orders, product allocations, jar balances, returns, and outstanding amounts from one clear place.",
      img: "/images/aquzio/aquzio_distributor_jars_1786549015243.png",
      badge: "Distributor Allocation & Ledger",
      objectPos: "object-center",
      metrics: [
        { label: "Active Distributors", val: "42 Outlets" },
        { label: "Jars With Distributors", val: "3,240 Jars" },
        { label: "Pending Returns", val: "180 Jars" },
      ],
    },
    {
      num: "05",
      id: "jar",
      title: "JAR MANAGEMENT",
      tagline: "Know where your reusable jars are.",
      desc: "Aquzio's signature jar ledger tracks every 20L jar as it moves through Plant → Distributor → Customer → Return → Plant, eliminating lost jar leakage.",
      img: "/images/aquzio/aquzio_jar_management_1786549039715.png",
      badge: "Signature Jar Recovery Engine",
      objectPos: "object-center",
      metrics: [
        { label: "Total Plant Jars", val: "25,000 Units" },
        { label: "With Customers", val: "14,800 Jars" },
        { label: "In Circulation", val: "99.1% Accounted" },
      ],
    },
    {
      num: "06",
      id: "quality",
      title: "QUALITY LOGS",
      tagline: "Keep important quality checks organized.",
      desc: "Log daily TDS levels, pH testing, ozone treatment checks, lab microbiological tests, and batch compliance certs.",
      img: "/images/aquzio/aquzio_water_quality_1786549056487.png",
      badge: "Water Testing & Lab Logs",
      objectPos: "object-center",
      metrics: [
        { label: "Avg TDS Level", val: "45 PPM" },
        { label: "pH Level", val: "7.2 Balanced" },
        { label: "Ozone Check", val: "Passed (10:00 AM)" },
      ],
    },
    {
      num: "07",
      id: "customers",
      title: "CUSTOMERS",
      tagline: "Every customer. One clear view.",
      desc: "Manage retail shops, corporate offices, residential complexes, hotels, and distributors with individual jar deposit histories and custom rates.",
      img: "/images/aquzio/aquzio_customer_accounts_1786549394981.png",
      badge: "Account History & Deposits",
      objectPos: "object-center",
      metrics: [
        { label: "Active Clients", val: "1,280 Outlets" },
        { label: "Jar Deposits Held", val: "₹14,50,000" },
        { label: "Repeat Orders", val: "94%" },
      ],
    },
    {
      num: "08",
      id: "insights",
      title: "BUSINESS INSIGHTS",
      tagline: "Stop guessing. Start understanding.",
      desc: "Get simple, actionable business summaries every evening: daily profit margins, plant productivity, distributor activity, and jar loss alerts.",
      img: "/images/aquzio/aquzio_business_insights_1786549422104.png",
      badge: "Executive Business Summary",
      objectPos: "object-center",
      metrics: [
        { label: "Monthly Output", val: "3,80,000 Units" },
        { label: "Net Margin", val: "+18.4% YoY" },
        { label: "Jar Loss Rate", val: "< 0.4%" },
      ],
    },
  ];

  const currentFeature = features[activeFeatureIndex];

  return (
    <div className="min-h-screen bg-[#F4F3DC] text-[#2D151F] selection:bg-[#2D151F] selection:text-[#FAF8F3] font-sans overflow-x-hidden">
      {/* ─── Dedicated Navigation ─── */}
      <InternalNavbar active="aquzio" />

      {/* ─── SECTION 01: HERO ─── */}
      <section className="relative pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 px-6 sm:px-12 max-w-6xl mx-auto flex flex-col gap-10 items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 bg-[#2D151F]/5 border border-[#2D151F]/15 px-4 py-1.5 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C0714A]">
            AQUZIO WATER MANAGEMENT PLATFORM
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-4xl sm:text-7xl md:text-8xl font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.02] max-w-4xl"
        >
          Run your water business <br className="hidden sm:block" />
          <span className="font-medium text-[#C0714A]">with confidence.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl"
        >
          Aquzio brings production, stock, sales, distributor management, quality, and jar tracking together into one simple workspace designed specifically for water manufacturing plants.
        </motion.p>

        {/* Primary & Secondary Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-2"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 bg-[#2D151F] text-[#FAF8F3] px-8 py-4 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#C0714A] transition-all duration-300 shadow-xl cursor-pointer"
          >
            <span>REQUEST A DEMO</span>
            <span className="w-5 h-5 rounded-full bg-[#FAF8F3] text-[#2D151F] flex items-center justify-center group-hover:bg-[#2D151F] group-hover:text-[#FAF8F3] transition-colors duration-300 text-xs">
              →
            </span>
          </Link>

          <a
            href="#features"
            className="inline-flex items-center gap-2 bg-[#2D151F]/5 border border-[#2D151F]/15 text-[#2D151F] px-7 py-4 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2D151F]/10 transition-colors"
          >
            SEE HOW AQUZIO WORKS ↓
          </a>
        </motion.div>

        {/* Supporting Trust Tag */}
        <p className="font-mono text-xs text-[#2D151F]/60 uppercase tracking-wider font-medium">
          Built for packaged drinking water businesses — from growing plants to established operations.
        </p>

        {/* ─── Hero Visual Panel (Atmospheric Manufacturing Image + Floating Live Operational Card) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative w-full max-w-5xl mt-6 rounded-3xl overflow-hidden border border-[#2D151F]/15 shadow-2xl shadow-[#2D151F]/15 bg-[#2D151F]"
        >
          <div className="relative h-[340px] sm:h-[460px] md:h-[540px] w-full">
            <SafeImage
              src="/images/aquzio/aquzio_hero_plant_1786548635956.png"
              alt="Aquzio Packaged Water Plant Production Line"
              fill
              priority
              className="object-cover object-center opacity-85 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D151F] via-[#2D151F]/30 to-transparent" />

            {/* Floating Live Operational Card 01 (Top Left) */}
            <div className="absolute top-6 left-6 sm:top-10 sm:left-10 bg-[#FAF8F3]/95 backdrop-blur-md border border-[#2D151F]/15 p-5 sm:p-6 rounded-2xl text-left shadow-2xl max-w-[260px] sm:max-w-[290px]">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#C0714A] font-bold mb-1">
                <span className="w-2 h-2 rounded-full bg-[#C0714A] animate-pulse" />
                TODAY&apos;S PLANT PRODUCTION
              </div>
              <div className="text-2xl sm:text-3xl font-serif font-light text-[#2D151F]">
                12,480 Units
              </div>
              <div className="font-mono text-[11px] text-[#2D151F]/70 mt-1">
                20L Jars: 4,200 | 1L Bottles: 8,280
              </div>
            </div>

            {/* Floating Live Operational Card 02 (Bottom Right) */}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 bg-[#2D151F]/90 backdrop-blur-md border border-[#FAF8F3]/20 p-5 sm:p-6 rounded-2xl text-left shadow-2xl text-[#FAF8F3] max-w-[260px] sm:max-w-[300px]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#FAF8F3]/60 font-bold mb-1">
                <span>DISTRIBUTOR NETWORK</span>
                <span className="text-[#C0714A]">ACTIVE</span>
              </div>
              <div className="text-xl sm:text-2xl font-sans font-medium text-[#FAF8F3]">
                42 Active Outlets
              </div>
              <div className="font-mono text-[11px] text-[#FAF8F3]/70 mt-1">
                3,240 Reusable 20L Jars Accounted
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── SECTION 02: PROBLEM SECTION ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[#2D151F]/15">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-bold">
            THE REAL-WORLD PROBLEM
          </span>

          <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-normal text-[#2D151F] tracking-[-0.035em] leading-[1.08]">
            Your business is growing. <br />
            <span className="text-[#2D151F]/70 font-light">Your operations shouldn&apos;t get complicated.</span>
          </h2>

          <p className="font-sans text-base sm:text-xl text-[#2D151F]/80 font-normal leading-relaxed max-w-2xl">
            Running a water business means keeping track of daily production, raw materials, 20L jars, retail customers, distributors, payments, and returns every single day. When information lives in notebooks, Excel files, and WhatsApp messages, it becomes difficult to know what is actually happening.
          </p>

          <div className="font-mono text-sm uppercase tracking-widest text-[#C0714A] font-bold pt-2">
            AQUZIO BRINGS IT TOGETHER.
          </div>

          {/* Problem Cards Transformation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6 text-left">
            <div className="bg-[#EAE8CE]/60 p-8 rounded-3xl border border-[#2D151F]/15 flex flex-col gap-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-bold">
                BEFORE AQUZIO // SCATTERED INFORMATION
              </div>
              <ul className="flex flex-col gap-3 font-sans text-sm sm:text-base text-[#2D151F]/80">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C0714A] font-bold">✕</span>
                  <span>Daily production written down in paper notebooks</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C0714A] font-bold">✕</span>
                  <span>Lost 20L jars because tracking relies on memory & messaging</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C0714A] font-bold">✕</span>
                  <span>Distributor balances scattered across multiple Excel sheets</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C0714A] font-bold">✕</span>
                  <span>No clear picture of daily profit until month-end reconciliation</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#2D151F] text-[#FAF8F3] p-8 rounded-3xl border border-[#2D151F]/20 flex flex-col gap-4 shadow-xl">
              <div className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-bold">
                WITH AQUZIO // ONE CONNECTED SYSTEM
              </div>
              <ul className="flex flex-col gap-3 font-sans text-sm sm:text-base text-[#FAF8F3]/85">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FAF8F3] font-bold">✓</span>
                  <span>One-tap shop floor logging for daily filling & production runs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FAF8F3] font-bold">✓</span>
                  <span>Automated 20L jar recovery ledger tracks every jar in circulation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FAF8F3] font-bold">✓</span>
                  <span>Real-time distributor allocation, jar returns, and balances</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#FAF8F3] font-bold">✓</span>
                  <span>Instant evening business summary showing sales, stock & collections</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 03: WHAT IS AQUZIO? (Accurate Business Journey) ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 bg-[#2D151F] text-[#FAF8F3] relative">
        <div className="max-w-6xl mx-auto flex flex-col gap-12 text-center items-center">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
              ONE SYSTEM FOR YOUR ENTIRE PLANT
            </span>
            <h2 className="font-sans text-3xl sm:text-6xl font-normal tracking-[-0.035em] leading-tight text-[#FAF8F3]">
              From production <br />
              <span className="text-[#FAF8F3]/70 font-light">to distributor accounts.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#FAF8F3]/75 font-normal leading-relaxed max-w-xl mx-auto">
              Aquzio is a simple business management platform designed specifically for packaged drinking water companies. Your team records daily work in seconds, turning entries into a clear picture of your business.
            </p>
          </div>

          <div className="font-mono text-xs uppercase tracking-widest text-[#C0714A] font-bold pt-2">
            FROM PRODUCTION TO DELIVERY
          </div>

          {/* Accurate Journey Steps */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 pt-4">
            {journeySteps.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F3]/10 border border-[#FAF8F3]/15 p-4 rounded-2xl flex flex-col justify-between text-left gap-4 hover:border-[#C0714A] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#C0714A] font-bold">{item.num}</span>
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-xs font-semibold text-[#FAF8F3] uppercase tracking-wider">{item.title}</span>
                  <span className="font-mono text-[10px] text-[#FAF8F3]/60">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 04: SIGNATURE "WATER FLOW" FEATURE SHOWCASE ─── */}
      <section id="features" ref={featureSectionRef} className="py-20 sm:py-28 px-6 sm:px-12 max-w-6xl mx-auto flex flex-col gap-14">
        <div className="text-center flex flex-col items-center gap-4 max-w-3xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-bold">
            OPERATIONAL CAPABILITIES
          </span>
          <h2 className="font-sans text-3xl sm:text-6xl font-normal text-[#2D151F] tracking-[-0.035em] leading-tight">
            Designed for how water companies actually work.
          </h2>
        </div>

        {/* ─── Water Flow Feature Category Navigation (All 8 Visible) ─── */}
        <div className="w-full max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-2">
            {features.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => setActiveFeatureIndex(idx)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  activeFeatureIndex === idx
                    ? "bg-[#2D151F] text-[#FAF8F3] font-bold shadow-md"
                    : "bg-[#FAF8F3] border border-[#2D151F]/15 text-[#2D151F]/70 hover:bg-[#2D151F]/10 hover:text-[#2D151F]"
                }`}
              >
                <span className="text-[#C0714A] text-[9px] sm:text-[10px] font-bold">{f.num}</span>
                <span>{f.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ─── Signature "Water Flow" Feature Transition Container ─── */}
        <div className="relative w-full min-h-[480px] sm:min-h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFeature.num}
              initial={{ opacity: 0, x: 24, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, y: -16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row items-center gap-10 sm:gap-14 bg-[#FAF8F3] border border-[#2D151F]/15 p-7 sm:p-10 md:p-12 rounded-3xl shadow-xl shadow-[#2D151F]/5"
            >
              {/* Feature Image Frame with Organic Liquid Mask Reveal */}
              <motion.div
                initial={{ clipPath: "circle(25% at 50% 50%)", scale: 0.96 }}
                animate={{ clipPath: "circle(100% at 50% 50%)", scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full md:w-1/2 h-[280px] sm:h-[360px] rounded-2xl overflow-hidden border border-[#2D151F]/15 shrink-0 bg-[#2D151F]"
              >
                <SafeImage
                  src={currentFeature.img}
                  alt={`Aquzio ${currentFeature.title} — ${currentFeature.tagline}`}
                  fill
                  className={`object-cover ${currentFeature.objectPos} opacity-95 hover:scale-105 transition-transform duration-700`}
                />
                <div className="absolute top-4 left-4 bg-[#2D151F]/90 backdrop-blur-md text-[#FAF8F3] font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#FAF8F3]/20 z-10">
                  {currentFeature.badge}
                </div>
              </motion.div>

              {/* Feature Content with Staggered Entrance */}
              <div className="w-full md:w-1/2 flex flex-col gap-5 text-left">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05, duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <span className="font-mono text-xs text-[#C0714A] font-bold">
                    FEATURE // {currentFeature.num} OF 08
                  </span>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="font-sans text-2xl sm:text-4xl font-normal text-[#2D151F] tracking-tight leading-snug"
                >
                  {currentFeature.title} — <br className="hidden sm:block" />
                  <span className="text-[#C0714A] font-light">{currentFeature.tagline}</span>
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16, duration: 0.4 }}
                  className="font-sans text-base text-[#2D151F]/80 font-normal leading-relaxed"
                >
                  {currentFeature.desc}
                </motion.p>

                {/* Metrics Chips */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.4 }}
                  className="grid grid-cols-3 gap-2.5 pt-2"
                >
                  {currentFeature.metrics.map((m, idx) => (
                    <div key={idx} className="bg-[#F4F3DC] border border-[#2D151F]/10 p-3 rounded-xl flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#2D151F]/60 font-semibold">{m.label}</span>
                      <span className="font-sans text-xs sm:text-sm font-bold text-[#2D151F]">{m.val}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature Carousel Nav Controls */}
        <div className="flex items-center justify-between pt-2 px-2">
          <button
            onClick={() => setActiveFeatureIndex((prev) => (prev > 0 ? prev - 1 : features.length - 1))}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F]/70 hover:text-[#2D151F] cursor-pointer"
          >
            ← PREVIOUS FEATURE
          </button>
          <span className="font-mono text-xs text-[#C0714A] font-bold">
            {activeFeatureIndex + 1} / {features.length}
          </span>
          <button
            onClick={() => setActiveFeatureIndex((prev) => (prev < features.length - 1 ? prev + 1 : 0))}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#2D151F]/70 hover:text-[#2D151F] cursor-pointer"
          >
            NEXT FEATURE →
          </button>
        </div>
      </section>

      {/* ─── SECTION 05: A DAY WITH AQUZIO (Timeline) ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 bg-[#2D151F] text-[#FAF8F3] relative">
        <div className="max-w-6xl mx-auto flex flex-col gap-12 text-center">
          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
              DAILY OPERATIONAL WORKFLOW
            </span>
            <h2 className="font-sans text-3xl sm:text-6xl font-normal tracking-[-0.035em] leading-tight">
              See how Aquzio fits into your day.
            </h2>
          </div>

          {/* Interactive Timeline Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {dayTimeline.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setDayTimeStep(idx)}
                className={`px-4 sm:px-6 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  dayTimeStep === idx
                    ? "bg-[#C0714A] text-[#FAF8F3] font-bold shadow-lg"
                    : "bg-[#FAF8F3]/10 text-[#FAF8F3]/70 hover:bg-[#FAF8F3]/20"
                }`}
              >
                {item.time} — {item.tag}
              </button>
            ))}
          </div>

          {/* Active Timeline Display Box */}
          <div className="max-w-3xl mx-auto w-full bg-[#FAF8F3] text-[#2D151F] p-8 sm:p-12 rounded-3xl border border-[#2D151F]/15 shadow-2xl text-left flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#2D151F]/15 pb-4">
              <span className="font-mono text-3xl sm:text-4xl font-bold text-[#C0714A]">
                {dayTimeline[dayTimeStep].time}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#2D151F]/50 font-bold">
                {dayTimeline[dayTimeStep].tag}
              </span>
            </div>

            <h3 className="font-sans text-2xl sm:text-4xl font-normal tracking-tight text-[#2D151F]">
              {dayTimeline[dayTimeStep].title}
            </h3>

            <p className="font-sans text-base sm:text-lg text-[#2D151F]/80 leading-relaxed font-normal">
              {dayTimeline[dayTimeStep].desc}
            </p>
          </div>

          <div className="font-serif text-2xl sm:text-3xl font-light text-[#FAF8F3]/70">
            THAT&apos;S AQUZIO.
          </div>
        </div>
      </section>

      {/* ─── SECTION 06: WHO IS AQUZIO FOR? ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 max-w-6xl mx-auto text-center flex flex-col gap-12">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-bold">
            HUMAN-CENTERED ROLES
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-normal text-[#2D151F] tracking-[-0.035em]">
            Everyone sees what they need.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {[
            { title: "BUSINESS OWNER", quote: "See the whole business.", desc: "Instant evening sales, profit margins, jar assets, and pending accounts on phone or desktop." },
            { title: "PLANT MANAGER", quote: "Keep operations moving.", desc: "Real-time production output, worker efficiency, raw material inventory, and maintenance logs." },
            { title: "PRODUCTION TEAM", quote: "Record today's work.", desc: "One-tap shop floor logging for jar washing, filling line counters, and batch numbers." },
            { title: "DISTRIBUTION TEAM", quote: "Keep products moving.", desc: "Clear distributor allocation sheets, empty jar returns, and account balance slips." },
            { title: "SALES TEAM", quote: "Know your customers.", desc: "Customer account histories, outstanding balances, jar deposit records, and automatic billing." },
            { title: "QUALITY TEAM", quote: "Keep quality records.", desc: "Daily TDS checks, pH testing logs, lab reports, and batch certification records." },
          ].map((role, idx) => (
            <div key={idx} className="bg-[#FAF8F3] border border-[#2D151F]/15 p-6 rounded-2xl flex flex-col gap-3 hover:border-[#C0714A] transition-colors">
              <span className="font-mono text-xs uppercase tracking-wider text-[#C0714A] font-bold">{role.title}</span>
              <span className="font-serif text-xl text-[#2D151F] italic">&ldquo;{role.quote}&rdquo;</span>
              <p className="font-sans text-sm text-[#2D151F]/75 leading-relaxed">{role.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 07: WHY AQUZIO (Editorial Grid) ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 bg-[#EAE8CE]/60 border-t border-[#2D151F]/15">
        <div className="max-w-6xl mx-auto flex flex-col gap-12 text-center">
          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-bold">
              BUILT FOR WATER BUSINESSES
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-normal text-[#2D151F] tracking-[-0.035em]">
              Built around the way water plants actually work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              { head: "LESS PAPERWORK", body: "Replace paper registers and lost notes with simple digital logging." },
              { head: "BETTER VISIBILITY", body: "Know exact jar stock, water inventory, and distributor accounts at any moment." },
              { head: "FEWER MISTAKES", body: "Eliminate manual calculation errors in product allocation and billing slips." },
              { head: "BETTER CONTROL", body: "Stop 20L jar leakage and trace every empty jar back to the customer or distributor." },
              { head: "SMARTER DECISIONS", body: "Understand profitable accounts, high-demand seasons, and plant productivity." },
              { head: "ONE CONNECTED BUSINESS", body: "Bring production, stock, sales, and accounts into one simple app." },
            ].map((item, idx) => (
              <div key={idx} className="bg-[#FAF8F3] border border-[#2D151F]/15 p-8 rounded-3xl flex flex-col gap-3">
                <span className="font-mono text-sm uppercase tracking-wider text-[#C0714A] font-bold">{item.head}</span>
                <p className="font-sans text-base text-[#2D151F]/80 leading-relaxed font-normal">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 08: TRUST & DATA CARE ─── */}
      <section className="py-20 sm:py-28 px-6 sm:px-12 max-w-4xl mx-auto text-center flex flex-col gap-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C0714A] font-bold">
          SECURE & RELIABLE
        </span>

        <h2 className="font-sans text-3xl sm:text-5xl font-normal text-[#2D151F] tracking-[-0.035em]">
          Your business information deserves care.
        </h2>

        <p className="font-sans text-base sm:text-lg text-[#2D151F]/80 font-normal leading-relaxed">
          Aquzio keeps your production records, customer accounts, and daily sales confidential and backed up safely. Your staff sees only what they need to perform their daily work.
        </p>
      </section>

      {/* ─── SECTION 09: FINAL CTA ─── */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 bg-[#2D151F] text-[#FAF8F3] text-center relative border-t border-[#FAF8F3]/15">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C0714A] font-bold">
            START YOUR AQUZIO DEMO
          </span>

          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl font-normal text-[#FAF8F3] tracking-[-0.035em] leading-tight">
            Your water business <br />
            <span className="text-[#FAF8F3]/70 font-light">deserves better control.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#FAF8F3]/80 font-light leading-relaxed max-w-2xl">
            Whether you are running a growing 20L jar bottling plant or an established multi-product water brand, Aquzio brings your daily operations together into one simple workplace.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 bg-[#FAF8F3] text-[#2D151F] px-9 py-4 rounded-xl font-mono text-xs uppercase tracking-[0.25em] font-bold hover:bg-[#C0714A] hover:text-[#FAF8F3] transition-all duration-300 shadow-2xl cursor-pointer"
            >
              <span>REQUEST A DEMO</span>
              <span className="w-5 h-5 rounded-full bg-[#2D151F] text-[#FAF8F3] flex items-center justify-center group-hover:bg-[#FAF8F3] group-hover:text-[#2D151F] transition-colors duration-300">
                →
              </span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#FAF8F3]/10 border border-[#FAF8F3]/20 text-[#FAF8F3] px-8 py-4 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#FAF8F3]/20 transition-colors"
            >
              TALK TO OUR TEAM
            </Link>
          </div>

          <p className="font-mono text-xs text-[#FAF8F3]/60 uppercase tracking-wider pt-2">
            No complicated setup. No technical knowledge required. Just a simpler way to manage your water business.
          </p>
        </div>
      </section>
    </div>
  );
}
