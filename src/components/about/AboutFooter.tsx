"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import logoImg from "../../../public/webzio-logo.png";

export default function AboutFooter() {
  return (
    <footer className="w-full max-w-7xl mx-auto py-16 px-6 sm:px-12 md:px-16 border-t border-[#F4F3DC]/10 text-[#F4F3DC]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F4F3DC]/10">
        
        {/* Company Identity */}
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
          <p className="font-inter text-xs text-[#F4F3DC]/60 max-w-sm leading-relaxed">
            Webzio is a premier software engineering and UI/UX design studio crafting category-defining digital products for global enterprises.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#F4F3DC]/40 mb-4 font-bold">
              NAVIGATION
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#F4F3DC]/75">
              <li><Link href="/" className="hover:text-[#F4F3DC] transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-[#F4F3DC] font-semibold">About</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">Services</Link></li>
              <li><Link href="/work" className="hover:text-[#F4F3DC] transition-colors">Works</Link></li>
              <li><Link href="/#contact" className="hover:text-[#F4F3DC] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#F4F3DC]/40 mb-4 font-bold">
              SERVICES
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#F4F3DC]/75">
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">UI/UX Design</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">Enterprise ERP</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">AI Engineering</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F3DC] transition-colors">Cloud Architecture</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#F4F3DC]/40 mb-4 font-bold">
              CONNECT
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#F4F3DC]/75">
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3DC] transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3DC] transition-colors">GitHub</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3DC] transition-colors">X (Twitter)</a></li>
              <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F3DC] transition-colors">Dribbble</a></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-inter text-[11px] text-[#F4F3DC]/50">
        <p>© {new Date().getFullYear()} Webzio International. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-[#F4F3DC] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#F4F3DC] transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
