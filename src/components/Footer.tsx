import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, ShieldCheck, Heart, ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-anthracite-950 text-gray-400 border-t border-anthracite-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-aur-500 flex items-center justify-center">
                <span className="text-black font-extrabold text-lg">A</span>
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                Ghișeul <span className="text-aur-400">AUR</span> Peretu
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Inițiativă civică gratuită dedicată sprijinirii cetățenilor în relația cu administrația publică locală și centrală. Simplu, clar, fără birocrație inutilă.
            </p>
            <div className="flex items-center gap-2 text-xs text-aur-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Servicii 100% Gratuite pentru toți cetățenii</span>
            </div>
          </div>

          {/* Col 2: Location & Contact */}
          <div id="contact" className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              Punct de Asistență Peretu
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-aur-400 shrink-0 mt-0.5" />
                <span>Sediul local Peretu, Județul Teleorman</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-aur-400 shrink-0" />
                <span>Asistență directă la sediu</span>
              </li>
            </ul>
            <p className="text-xs text-gray-500 pt-2">
              Operatorul completează și tipărește formularele pe loc, gata de semnare și depunere la primărie sau instituții.
            </p>
          </div>

          {/* Col 3: Operator & Transparency */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              Acces & Transparență
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Datele personale introduse la sediu nu se stochează pe servere. Formularele sunt generate local și tipărite imediat pentru cetățean.
            </p>
            <div className="pt-2">
              <Link
                href="/operator"
                className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-anthracite-800 hover:bg-anthracite-700 text-gray-300 hover:text-white border border-anthracite-700 transition-colors"
              >
                Autentificare Operator Ghișeu
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-anthracite-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Ghișeul AUR. Asistență administrativă gratuită.</p>
          <div className="flex items-center gap-1">
            <span>Realizat cu respect pentru cetățenii din Peretu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
