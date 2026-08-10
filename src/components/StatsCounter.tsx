'use client';

import React, { useEffect, useState } from 'react';
import { Users, FileCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { StatsData } from '@/lib/types';

interface StatsCounterProps {
  initialStats?: StatsData;
}

export function StatsCounter({ initialStats }: StatsCounterProps) {
  const [stats, setStats] = useState<StatsData>(
    initialStats || {
      citizensHelped: 127,
      formsGenerated: 214,
      lastUpdated: new Date().toISOString(),
    }
  );
  const [loading, setLoading] = useState(!initialStats);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error('Error fetching live stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-aur-50 text-aur-800 border border-aur-200">
            <TrendingUp className="w-3.5 h-3.5 text-aur-600" />
            Impactul la nivel local
          </span>
          <h3 className="text-lg font-bold text-anthracite-900 mt-2">
            Rezultate concrete în comunitatea Peretu
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {/* Citizens Helped */}
          <div className="flex flex-col items-center justify-center p-4 text-center group">
            <div className="w-14 h-14 rounded-2xl bg-aur-100/80 border border-aur-200 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-aur-200 transition-all duration-300">
              <Users className="w-7 h-7 text-aur-800" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-anthracite-900 tracking-tight mb-1">
              {stats.citizensHelped}
            </div>
            <p className="text-sm font-semibold text-gray-700">
              Cetățeni ajutați
            </p>
            <span className="text-xs text-gray-500 mt-1">
              Asistență gratuită oferită la sediu
            </span>
          </div>

          {/* Forms Generated */}
          <div className="flex flex-col items-center justify-center p-4 text-center group pt-6 sm:pt-4">
            <div className="w-14 h-14 rounded-2xl bg-anthracite-100 border border-anthracite-200 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-anthracite-200 transition-all duration-300">
              <FileCheck className="w-7 h-7 text-anthracite-800" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-anthracite-900 tracking-tight mb-1">
              {stats.formsGenerated}
            </div>
            <p className="text-sm font-semibold text-gray-700">
              Formulare generate
            </p>
            <span className="text-xs text-gray-500 mt-1">
              Cereri oficiale redactate și tipărite
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
