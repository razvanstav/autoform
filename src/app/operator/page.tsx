'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FORM_TEMPLATES } from '@/lib/forms-config';
import {
  FileEdit,
  ArrowRight,
  Search,
  FileText,
  Building,
  ScrollText,
  MessageSquare,
  HelpCircle,
  Sparkles,
  Zap,
  Info
} from 'lucide-react';

export default function OperatorDashboardPage() {
  const [search, setSearch] = useState('');

  const filteredForms = FORM_TEMPLATES.filter(
    (form) =>
      form.title.toLowerCase().includes(search.toLowerCase()) ||
      form.description.toLowerCase().includes(search.toLowerCase()) ||
      form.shortCode.toLowerCase().includes(search.toLowerCase()) ||
      form.badge.toLowerCase().includes(search.toLowerCase())
  );

  const getFormIcon = (slug: string) => {
    switch (slug) {
      case 'cerere-generala-primarie':
        return <Building className="w-8 h-8 text-blue-600" />;
      case 'cerere-certificat-fiscal':
        return <ScrollText className="w-8 h-8 text-amber-600" />;
      case 'cerere-adeverinta-registru-agricol':
        return <FileText className="w-8 h-8 text-emerald-600" />;
      case 'petitie-sesizare':
        return <MessageSquare className="w-8 h-8 text-purple-600" />;
      case 'solicitare-informatii-publice':
        return <HelpCircle className="w-8 h-8 text-rose-600" />;
      default:
        return <FileEdit className="w-8 h-8 text-aur-600" />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title & Instructions Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-aur-100 text-aur-900 border border-aur-200 mb-2">
            <Zap className="w-3.5 h-3.5 text-aur-700" />
            Panou de Lucru Operator Ghișeu
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-anthracite-950 tracking-tight">
            Ghișeul AUR Peretu
          </h1>
          <p className="text-lg sm:text-xl font-bold text-gray-700 mt-1">
            „Ce document vrei să completezi?”
          </p>
        </div>

        {/* Quick Search */}
        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Caută formular (ex: fiscal, APIA, petiție)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-aur-400 focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>

      {/* Info notice about zero permanent personal data */}
      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Info className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>
            <strong>Protecția Datelor (GDPR):</strong> Datele introduse sunt procesate exclusiv în memorie pentru asamblarea fișierului PDF și tipărire. Nu se stochează CNP-uri sau date de identificare în baza de date.
          </span>
        </div>
      </div>

      {/* Grid of 5 Big Form Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms.map((form) => (
          <Link
            key={form.id}
            href={`/operator/formular/${form.slug}`}
            className="group relative bg-white rounded-3xl border-2 border-gray-200 hover:border-aur-500 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
          >
            <div>
              {/* Form Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-black px-3 py-1 rounded-lg bg-gray-100 text-anthracite-900 group-hover:bg-aur-100 group-hover:text-aur-900 transition-colors">
                  {form.shortCode}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-gray-600">
                  {form.badge}
                </span>
              </div>

              {/* Icon & Title */}
              <div className="flex items-start gap-4 mb-3">
                <div className="p-3 rounded-2xl bg-gray-50 group-hover:bg-aur-50 transition-colors shrink-0">
                  {getFormIcon(form.slug)}
                </div>
                <div>
                  <h3 className="text-xl font-black text-anthracite-950 group-hover:text-aur-700 transition-colors leading-snug">
                    {form.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    {form.institution}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed mt-2 mb-6">
                {form.description}
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-500 font-medium">
                {form.fields.length} câmpuri
              </span>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-anthracite-950 group-hover:bg-aur-500 text-white group-hover:text-black font-extrabold text-xs sm:text-sm transition-all">
                <span>Completează datele</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
