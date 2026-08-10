'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Lock, User, ArrowLeft, AlertCircle, Loader2, Sparkles } from 'lucide-react';

export default function OperatorLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || 'Date de autentificare incorecte.');
        setLoading(false);
        return;
      }

      // Successful login -> navigate to operator dashboard
      router.push('/operator');
      router.refresh();
    } catch (err) {
      console.error('Login request failed:', err);
      setError('Eroare de conexiune. Încercați din nou.');
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setUsername('admin');
    setPassword('GhiseuAUR!2026#Peretu');
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-gray-50 via-white to-gray-100 p-4 sm:p-6">
      {/* Back to Citizen Portal */}
      <div className="w-full max-w-md mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-anthracite-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Înapoi la Zona Publică pentru Cetățeni</span>
        </Link>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-200/80 p-8 sm:p-10 relative overflow-hidden">
        {/* Top gold bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-aur-400 via-aur-500 to-aur-600" />

        {/* Logo & Title */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block group mb-3" title="Mergi pe prima pagină">
            <div className="relative h-20 w-36 mx-auto transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Logo Ghișeul AUR"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-anthracite-950 tracking-tight">
            Autentificare Operator
          </h1>
          <p className="text-xs text-gray-500 mt-1 font-medium">
            Acces dedicat reprezentantului aflat la sediu
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Eroare autentificare</p>
              <p className="text-xs text-red-700 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-anthracite-800 uppercase tracking-wider mb-2">
              Nume Utilizator (Username)
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ex: admin"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-aur-400 focus:border-transparent text-sm font-medium text-anthracite-900 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-anthracite-800 uppercase tracking-wider mb-2">
              Parolă Operator
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Introduceți parola..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-aur-400 focus:border-transparent text-sm font-medium text-anthracite-900 transition-all"
              />
            </div>
          </div>

          {/* Quick Demo Credentials Helper */}
          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600 flex items-center justify-between">
            <span className="text-gray-500 font-medium">Cont Demo MVP:</span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-xs font-bold text-aur-700 hover:text-aur-800 bg-aur-100 hover:bg-aur-200 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Completează automat
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl bg-anthracite-950 hover:bg-black text-white font-extrabold text-base shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-70 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Se verifică datele...</span>
              </>
            ) : (
              <span>AUTENTIFICARE OPERATOR</span>
            )}
          </button>
        </form>
      </div>

      <p className="text-xs text-gray-500 text-center mt-8">
        Ghișeul Digital • Datele personale nu sunt stocate pe server
      </p>
    </div>
  );
}
