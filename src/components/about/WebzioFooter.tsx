"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import logoImg from "../../../public/webzio-logo.png";

export default function WebzioFooter() {
  return (
    <footer className="w-full bg-[#2D151F] text-[#FAF8F3] py-16 px-margin-mobile md:px-margin-desktop border-t border-[#FAF8F3]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FAF8F3]/10">
        
        {/* Brand Column */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <Link href="/" className="inline-block">
            <Image
              src={logoImg}
              alt="Webzio Technology"
              width={130}
              height={34}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <p className="font-body-md text-sm text-[#FAF8F3]/70 max-w-sm leading-relaxed">
            Webzio Technology is a digital product engineering and custom software development company crafting category-defining digital products and enterprise platforms.
          </p>
        </div>

        {/* Links Navigation */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] mb-4 font-bold">
              NAVIGATION
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#FAF8F3]/80">
              <li><Link href="/" className="hover:text-[#FAF8F3] transition-colors">Home</Link></li>
              <li><Link href="/work" className="hover:text-[#FAF8F3] transition-colors">Work</Link></li>
              <li><Link href="/about" className="text-[#FAF8F3] font-bold">About</Link></li>
              <li><Link href="/founder" className="hover:text-[#FAF8F3] transition-colors">Founder</Link></li>
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">Services</Link></li>
              <li><Link href="/aquzio" className="hover:text-[#FAF8F3] transition-colors">Aquzio</Link></li>
              <li><Link href="/contact" className="hover:text-[#FAF8F3] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] mb-4 font-bold">
              SOLUTIONS
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#FAF8F3]/80">
              <li><Link href="/services/web-development" className="hover:text-[#FAF8F3] transition-colors">Web Development</Link></li>
              <li><Link href="/services/software-development" className="hover:text-[#FAF8F3] transition-colors">Custom Software</Link></li>
              <li><Link href="/services/erp-solutions" className="hover:text-[#FAF8F3] transition-colors">Manufacturing ERP</Link></li>
              <li><Link href="/services/ai-development" className="hover:text-[#FAF8F3] transition-colors">AI &amp; ML Solutions</Link></li>
              <li><Link href="/services/cloud-deployment" className="hover:text-[#FAF8F3] transition-colors">Cloud Architecture</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] mb-4 font-bold">
              PRODUCTS &amp; ECOSYSTEM
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#FAF8F3]/80">
              <li><a href="https://aquzio.webziotech.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">Aquzio ERP ↗</a></li>
              <li><a href="https://billaura.webziotech.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">BillAura Billing ↗</a></li>
              <li><a href="https://ziotools.webziotech.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">ZioTools Suite ↗</a></li>
              <li><a href="https://syncmie.webziotech.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">SyncMie NFC ↗</a></li>
              <li><a href="https://www.taptch.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">Taptch Cards ↗</a></li>
              <li><a href="https://www.edrops.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">Edrops Logistics ↗</a></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Footer Legal & Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-label-mono text-xs text-[#FAF8F3]/50">
        <p>© {new Date().getFullYear()} Webzio Technology. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-[#FAF8F3] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#FAF8F3] transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
