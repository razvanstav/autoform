'use client';

import React from 'react';
import { CitizenGuide } from '@/lib/types';
import { FileText, ArrowRight, CheckSquare, Clock, MapPin } from 'lucide-react';

interface GuideCardProps {
  guide: CitizenGuide;
  onSelect: (guide: CitizenGuide) => void;
}

export function GuideCard({ guide, onSelect }: GuideCardProps) {
  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'APIA':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Primărie':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Cadastru':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  return (
    <div
      onClick={() => onSelect(guide)}
      className="group relative bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-aur-400/80 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Top bar: Category + Document count */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getBadgeColor(
              guide.category
            )}`}
          >
            {guide.category}
          </span>
          <span className="text-xs font-medium text-gray-500 flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-full">
            <CheckSquare className="w-3.5 h-3.5 text-gray-600" />
            {guide.requiredDocuments.length} acte necesare
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-anthracite-900 group-hover:text-aur-600 transition-colors leading-snug mb-3">
          {guide.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mb-6">
          {guide.summary}
        </p>
      </div>

      {/* Footer Info & Action */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          Verificat: {guide.lastVerifiedAt}
        </span>
        <div className="inline-flex items-center gap-1.5 font-bold text-sm text-anthracite-900 group-hover:text-aur-600 transition-colors">
          <span>Vezi actele și pașii</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
}
