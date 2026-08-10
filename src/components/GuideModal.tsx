'use client';

import React, { useState } from 'react';
import { CitizenGuide } from '@/lib/types';
import { X, CheckCircle2, Circle, ArrowRight, Printer, AlertCircle, MapPin, Clock, Coins, ShieldAlert } from 'lucide-react';

interface GuideModalProps {
  guide: CitizenGuide | null;
  onClose: () => void;
}

export function GuideModal({ guide, onClose }: GuideModalProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  if (!guide) return null;

  const toggleDoc = (index: number) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;
  const totalCount = guide.requiredDocuments.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-gray-100 bg-gradient-to-b from-gray-50/80 to-white flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-aur-100 text-aur-900 border border-aur-200 uppercase tracking-wider">
                {guide.category}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                Ghid pas cu pas • Actualizat: {guide.lastVerifiedAt}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-anthracite-900 leading-tight">
              {guide.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-anthracite-900 transition-colors shrink-0"
            aria-label="Închide ghidul"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-8 print:p-0">
          {/* Summary Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-amber-950 text-sm sm:text-base leading-relaxed">
            <p className="font-semibold">{guide.summary}</p>
            {guide.description && guide.description !== guide.summary && (
              <p className="mt-2 text-xs sm:text-sm text-amber-900/80 leading-relaxed">
                {guide.description}
              </p>
            )}
          </div>

          {/* SECTION 1: Required Documents Checklist */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-anthracite-900 flex items-center gap-2">
                  <span>Ai nevoie de următoarele acte:</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  Bifează actele pe care le ai deja pregătite: ({checkedCount}/{totalCount})
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {guide.requiredDocuments.map((doc, idx) => {
                const isChecked = !!checkedDocs[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleDoc(idx)}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer select-none ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-white border-gray-200 hover:border-aur-400 hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-300 hover:text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-bold text-base ${
                            isChecked ? 'text-emerald-950 line-through' : 'text-anthracite-900'
                          }`}
                        >
                          {doc.name}
                        </span>
                        {doc.mandatory ? (
                          <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-200">
                            Obligatoriu
                          </span>
                        ) : (
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                            Opțional / Dacă e cazul
                          </span>
                        )}
                      </div>
                      {doc.description && (
                        <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                          {doc.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: Steps to Follow */}
          <div>
            <h3 className="text-lg sm:text-xl font-black text-anthracite-900 mb-4">
              Ce trebuie să faci (Pas cu Pas):
            </h3>

            <div className="space-y-4">
              {guide.steps.map((step) => (
                <div
                  key={step.number}
                  className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/80 border border-gray-200/80"
                >
                  <div className="w-8 h-8 rounded-xl bg-aur-500 text-black font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-base text-anthracite-900">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                      {step.description}
                    </p>
                    {step.tip && (
                      <div className="mt-2.5 p-2.5 rounded-lg bg-white border border-gray-200 text-xs text-gray-600 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-aur-600 shrink-0 mt-0.5" />
                        <span><strong>Sfat util:</strong> {step.tip}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: Location, Fees, Observations */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-aur-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-anthracite-900">Unde depui actele:</span>
                <p className="text-gray-700 mt-0.5">{guide.whereToGo}</p>
              </div>
            </div>

            {guide.fees && (
              <div className="flex items-start gap-3 pt-2 border-t border-gray-200/60">
                <Coins className="w-5 h-5 text-aur-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-anthracite-900">Costuri / Taxe:</span>
                  <p className="text-gray-700 mt-0.5">{guide.fees}</p>
                </div>
              </div>
            )}

            {guide.estimatedTime && (
              <div className="flex items-start gap-3 pt-2 border-t border-gray-200/60">
                <Clock className="w-5 h-5 text-aur-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-anthracite-900">Termen estimat:</span>
                  <p className="text-gray-700 mt-0.5">{guide.estimatedTime}</p>
                </div>
              </div>
            )}

            {guide.observations && (
              <div className="flex items-start gap-3 pt-2 border-t border-gray-200/60">
                <ShieldAlert className="w-5 h-5 text-aur-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-anthracite-900">Observații importante:</span>
                  <p className="text-gray-700 mt-0.5 leading-relaxed">{guide.observations}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer with Actions */}
        <div className="px-6 sm:px-8 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-4">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 text-anthracite-800 text-sm font-bold shadow-sm transition-all"
          >
            <Printer className="w-4 h-4 text-gray-600" />
            <span>Printează lista de acte</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-anthracite-900 hover:bg-black text-white text-sm font-bold shadow-md transition-all"
          >
            Am înțeles
          </button>
        </div>
      </div>
    </div>
  );
}
