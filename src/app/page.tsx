'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { StatsCounter } from '@/components/StatsCounter';
import { GuideCard } from '@/components/GuideCard';
import { GuideModal } from '@/components/GuideModal';
import { CITIZEN_GUIDES } from '@/lib/guides-data';
import { CitizenGuide } from '@/lib/types';
import {
  FileText,
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Clock,
  Sparkles,
  HelpCircle,
  PhoneCall,
  UserCheck,
  Printer,
  Compass
} from 'lucide-react';

export default function LandingPage() {
  const [selectedGuide, setSelectedGuide] = useState<CitizenGuide | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Toate');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Toate', 'APIA', 'Primărie', 'Cadastru'];

  const filteredGuides = useMemo(() => {
    return CITIZEN_GUIDES.filter((guide) => {
      const matchesCategory =
        activeCategory === 'Toate' || guide.category === activeCategory;
      const matchesSearch =
        guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guide.requiredDocuments.some((d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-gray-100 bg-gradient-to-b from-white via-white to-gray-50/60">
          {/* Subtle background glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-aur-200/20 blur-[100px] pointer-events-none rounded-full" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            {/* Top Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-aur-50 text-aur-900 border border-aur-200/90 shadow-sm mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-aur-500 animate-pulse" />
              <span>Ghișeul AUR Peretu • Serviciu 100% Gratuit pentru Cetățeni</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-anthracite-950 tracking-tight leading-[1.1] mb-6">
              Ghișeul <span className="text-aur-500 inline-block">AUR</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-anthracite-800 tracking-tight max-w-3xl mx-auto mb-4">
              „Asistență administrativă, simplă și gratuită.”
            </p>

            {/* Main Message */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
              Nu știi ce acte îți trebuie? Îți explicăm simplu, pas cu pas.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#ghiduri"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-anthracite-950 hover:bg-black text-white font-extrabold text-base sm:text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group"
              >
                <span>VEZI GHIDURILE</span>
                <ArrowRight className="w-5 h-5 text-aur-400 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#cum-functioneaza"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-gray-100 text-anthracite-800 font-bold text-base border border-gray-200 shadow-sm transition-all"
              >
                <HelpCircle className="w-5 h-5 text-gray-500" />
                <span>Cum funcționează?</span>
              </a>
            </div>

            {/* Reassurance Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mt-14 pt-10 border-t border-gray-100 text-left">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-anthracite-900">Fără cont de utilizator</h4>
                  <p className="text-[11px] text-gray-500">Informații libere și directe</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-aur-50 border border-aur-100 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5 text-aur-700" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-anthracite-900">Operator la sediu</h4>
                  <p className="text-[11px] text-gray-500">Îți completează cererea pe loc</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                  <Printer className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-anthracite-900">Formulare gata de print</h4>
                  <p className="text-[11px] text-gray-500">Format A4 oficial pentru depus</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LIVE STATS SECTION */}
        <section className="py-4 bg-[#FCFCFD]">
          <StatsCounter />
        </section>

        {/* CITIZEN GUIDES SECTION ("Ce acte îmi trebuie?") */}
        <section id="ghiduri" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-aur-100 text-aur-900 border border-aur-200 uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5 text-aur-700" />
              Ghiduri Publice pentru Cetățeni
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-anthracite-950 tracking-tight mb-4">
              Ce acte îmi trebuie?
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Alege situația ta administrativă pentru a vedea lista exactă de documente, pașii necesari și unde trebuie să mergi.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            {/* Category pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-anthracite-900 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search bar */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Caută după act sau situație..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-aur-400 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Guides Grid */}
          {filteredGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map((guide) => (
                <GuideCard
                  key={guide.id}
                  guide={guide}
                  onSelect={(g) => setSelectedGuide(g)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 p-8">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-700">Nu am găsit ghiduri pentru căutarea ta</h3>
              <p className="text-sm text-gray-500 mt-1">Încearcă să schimbi termenul căutat sau categoria selectată.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Toate');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-anthracite-800"
              >
                Resetează filtrele
              </button>
            </div>
          )}
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="cum-functioneaza" className="py-20 bg-white border-y border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-anthracite-950 tracking-tight mb-4">
                Cum funcționează Ghișeul AUR?
              </h2>
              <p className="text-base text-gray-600">
                Am simplificat la maxim interacțiunea cu birocrația. Fără conturi pe internet, fără formulare complicate de completat de acasă.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <div className="bg-gray-50/70 rounded-2xl p-7 border border-gray-100 relative group hover:border-aur-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-aur-500 text-black font-extrabold text-lg flex items-center justify-center mb-5 shadow-sm">
                  1
                </div>
                <h3 className="text-xl font-bold text-anthracite-900 mb-2">
                  Află ce acte ai nevoie
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Citești ghidul nostru simplu de pe telefon sau calculator și pregătești actele de acasă (buletin, titlu proprietate etc.).
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-gray-50/70 rounded-2xl p-7 border border-gray-100 relative group hover:border-aur-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-anthracite-900 text-white font-extrabold text-lg flex items-center justify-center mb-5 shadow-sm">
                  2
                </div>
                <h3 className="text-xl font-bold text-anthracite-900 mb-2">
                  Vino la sediul din Peretu
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Reprezentantul nostru fizic de la sediu te întâmpină cu amabilitate și preia datele cererii tale.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-gray-50/70 rounded-2xl p-7 border border-gray-100 relative group hover:border-aur-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-aur-500 text-black font-extrabold text-lg flex items-center justify-center mb-5 shadow-sm">
                  3
                </div>
                <h3 className="text-xl font-bold text-anthracite-900 mb-2">
                  Primești cererea tipărită
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Operatorul completează și tipărește formularul pe loc. Doar îl semnezi și mergi direct să-l depui la primărie sau instituție!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CALLOUT SECTION (PERETU LOCATION) */}
        <section className="py-16 bg-[#FCFCFD]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-gradient-to-br from-anthracite-900 to-anthracite-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-aur-500/10 blur-3xl pointer-events-none rounded-full" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-3 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-aur-500/20 text-aur-300 border border-aur-500/30">
                    <MapPin className="w-3.5 h-3.5" />
                    Sediul Ghișeul AUR Peretu
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Ai nevoie de ajutor la completarea cererilor?
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 max-w-xl">
                    Te așteptăm la sediul nostru din Peretu. Asistența este complet gratuită pentru toți locuitorii comunei și din zonele limitrofe.
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href="#ghiduri"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-aur-500 hover:bg-aur-400 text-black font-extrabold text-sm shadow-lg transition-all"
                  >
                    <span>Consultă actele necesare</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Guide Detail Modal */}
      <GuideModal
        guide={selectedGuide}
        onClose={() => setSelectedGuide(null)}
      />
    </div>
  );
}
