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
              alt="Webzio International"
              width={130}
              height={34}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <p className="font-body-md text-sm text-[#FAF8F3]/70 max-w-sm leading-relaxed">
            Webzio is a premier software engineering and product design studio crafting category-defining digital products for ambitious global enterprises.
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
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">Services</Link></li>
              <li><Link href="/#contact" className="hover:text-[#FAF8F3] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] mb-4 font-bold">
              SOLUTIONS
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#FAF8F3]/80">
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">UI/UX Systems</Link></li>
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">Web Applications</Link></li>
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">Manufacturing ERP</Link></li>
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">AI & ML Agents</Link></li>
              <li><Link href="/services" className="hover:text-[#FAF8F3] transition-colors">Cloud Architecture</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-label-mono text-xs uppercase tracking-widest text-[#C0714A] mb-4 font-bold">
              CONNECT
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#FAF8F3]/80">
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">GitHub</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">X (Twitter)</a></li>
              <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FAF8F3] transition-colors">Dribbble</a></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Footer Legal & Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-label-mono text-xs text-[#FAF8F3]/50">
        <p>© {new Date().getFullYear()} Webzio International. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-[#FAF8F3] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#FAF8F3] transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
