'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  Shield,
  UserPlus,
  LogOut,
  ExternalLink,
  MapPin,
  CheckCircle2,
  FileCheck,
  Users,
  Sparkles
} from 'lucide-react';
import { StatsData } from '@/lib/types';

export function OperatorHeader() {
  const router = useRouter();
  const [stats, setStats] = useState<StatsData>({
    citizensHelped: 127,
    formsGenerated: 214,
    lastUpdated: '',
  });
  const [addingCitizen, setAddingCitizen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch current stats
  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleAddCitizen = async () => {
    if (addingCitizen) return;
    setAddingCitizen(true);

    try {
      const res = await fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'incrementCitizens', count: 1 }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.stats) {
          setStats(data.stats);
        }

        // Trigger confetti celebration
        try {
          confetti({
            particleCount: 60,
            spread: 70,
            origin: { y: 0.15, x: 0.85 },
            colors: ['#E5A910', '#FFC72C', '#141619', '#10B981'],
          });
        } catch {}

        setToastMessage('+1 Cetățean înregistrat ca asistat!');
        setTimeout(() => setToastMessage(null), 3500);
      }
    } catch (err) {
      console.error('Error incrementing citizen:', err);
    } finally {
      setAddingCitizen(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/operator/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
      router.push('/operator/login');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-anthracite-950 text-white border-b border-anthracite-800 shadow-md">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-20 right-4 sm:right-8 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in border border-emerald-400">
          <CheckCircle2 className="w-5 h-5 text-white" />
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Branding & Location */}
        <div className="flex items-center gap-4">
          <Link href="/operator" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-aur-500 flex items-center justify-center text-black font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              A
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Ghișeul <span className="text-aur-400">AUR</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-aur-500/20 text-aur-300 border border-aur-500/30">
                  Peretu
                </span>
              </div>
              <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Ghișeul Digital • Operator activ
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Live Stats Counters */}
        <div className="hidden lg:flex items-center gap-6 bg-anthracite-900/80 px-4 py-2 rounded-2xl border border-anthracite-800">
          <div className="flex items-center gap-2 text-xs">
            <Users className="w-4 h-4 text-aur-400" />
            <span className="text-gray-400">Cetățeni asistați:</span>
            <span className="font-extrabold text-white text-sm">
              {stats.citizensHelped}
            </span>
          </div>
          <div className="w-px h-4 bg-anthracite-700" />
          <div className="flex items-center gap-2 text-xs">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-400">Formulare emise:</span>
            <span className="font-extrabold text-white text-sm">
              {stats.formsGenerated}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Fast Quick Action: + CETĂȚEAN AJUTAT */}
          <button
            onClick={handleAddCitizen}
            disabled={addingCitizen}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-aur-500 hover:bg-aur-400 active:scale-95 text-black font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            title="Înregistrează un nou cetățean ajutat la sediul fizic"
          >
            <UserPlus className="w-4 h-4 text-black stroke-[2.5]" />
            <span className="hidden sm:inline">+ CETĂȚEAN AJUTAT</span>
            <span className="sm:hidden">+ CETĂȚEAN</span>
          </button>

          {/* Public Portal Link */}
          <Link
            href="/"
            target="_blank"
            className="p-2.5 rounded-xl bg-anthracite-900 hover:bg-anthracite-800 text-gray-300 hover:text-white border border-anthracite-800 transition-colors"
            title="Deschide Zona Publică pentru Cetățeni într-o filă nouă"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="p-2.5 rounded-xl bg-anthracite-900 hover:bg-red-950/60 text-gray-400 hover:text-red-400 border border-anthracite-800 transition-colors"
            title="Deconectare operator"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
