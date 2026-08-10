'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, FileText, HelpCircle, MapPin, Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-aur-400 to-aur-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
            <span className="text-black font-extrabold text-xl tracking-wider">A</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-tight text-anthracite-900">
                Ghișeul <span className="text-aur-600">AUR</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-aur-100 text-aur-800 border border-aur-200">
                <MapPin className="w-3 h-3 text-aur-700" />
                Peretu
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium hidden sm:block">
              Asistență administrativă gratuită
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#ghiduri"
            className="text-sm font-semibold text-anthracite-700 hover:text-aur-600 transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            Ce acte îmi trebuie?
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
            title="Acces dedicat reprezentanților Ghișeul AUR"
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
