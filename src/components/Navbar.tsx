'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, FileText, Printer, HelpCircle, MapPin } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo Only (No text) */}
        <Link href="/" className="flex items-center group py-2">
          <div className="relative h-14 w-24 sm:h-16 sm:w-28 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          <a
            href="#documente-sediu"
            className="text-sm font-semibold text-anthracite-800 hover:text-aur-600 transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-aur-600" />
            Ce acte îți facem la sediu
          </a>
          <a
            href="#ghiduri"
            className="text-sm font-semibold text-anthracite-700 hover:text-aur-600 transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            Ghiduri dosar
          </a>
          <a
            href="#cum-functioneaza"
            className="text-sm font-semibold text-anthracite-700 hover:text-aur-600 transition-colors flex items-center gap-1.5"
          >
            <HelpCircle className="w-4 h-4" />
            Cum funcționează
          </a>
          <a
            href="#contact"
            className="text-sm font-semibold text-anthracite-700 hover:text-aur-600 transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-4 h-4" />
            Sediul Peretu
          </a>
        </nav>

        {/* Operator Access Button (Discreet) */}
        <div className="flex items-center gap-3">
          <Link
            href="/operator"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-anthracite-600 hover:text-anthracite-900 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-all"
            title="Acces dedicat reprezentanților"
          >
            <Shield className="w-4 h-4 text-gray-400 group-hover:text-aur-600" />
            <span className="hidden sm:inline">ACCES OPERATOR</span>
            <span className="sm:hidden">OPERATOR</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
