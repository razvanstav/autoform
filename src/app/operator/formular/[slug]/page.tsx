'use client';

import React, { useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getFormTemplateBySlug } from '@/lib/forms-config';
import { FormField } from '@/lib/types';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  Download,
  Printer,
  RotateCcw,
  Edit3,
  Sparkles,
  ShieldCheck,
  Loader2,
  Eye,
  FileText,
  User,
  Send
} from 'lucide-react';

export default function FormCompletionPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const template = getFormTemplateBySlug(slug);

  // Form state
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    if (!template) return {};
    const initial: Record<string, any> = {};
    template.fields.forEach((field) => {
      initial[field.name] = field.defaultValue || '';
    });
    return initial;
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<'fill' | 'verify' | 'success'>('fill');
  const [generating, setGenerating] = useState(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);

  // Hidden print iframe
  const printIframeRef = useRef<HTMLIFrameElement>(null);

  if (!template) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-gray-200 p-8 max-w-lg mx-auto">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-black text-anthracite-950">Formularul nu a fost găsit</h2>
        <p className="text-sm text-gray-500 mt-2 mb-6">Formularul solicitat nu există sau este inactiv.</p>
        <Link
          href="/operator"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-anthracite-950 text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Înapoi la Dashboard</span>
        </Link>
      </div>
    );
  }

  // Handle Input Changes
  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Validate fields before verification
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    template.fields.forEach((field) => {
      if (field.required) {
        const val = formData[field.name];
        if (!val || (typeof val === 'string' && val.trim() === '')) {
          errors[field.name] = `Câmpul "${field.label}" este obligatoriu.`;
        }
      }
    });

    // CNP sanity check if provided
    if (formData.cnp && formData.cnp.trim().length !== 13) {
      errors.cnp = 'CNP-ul trebuie să aibă exact 13 cifre.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      // Scroll to first error
      const firstKey = Object.keys(errors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setValidationErrors({});
    setStep('verify');
  };

  // Generate PDF
  const handleGeneratePdf = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/pdf/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: template.slug, formData }),
      });

      if (!res.ok) {
        throw new Error('Generarea PDF-ului a eșuat.');
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setPdfBlobUrl(url);
      setStep('success');

      // Celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#E5A910', '#10B981', '#3B82F6', '#000000'],
        });
      } catch {}
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('A apărut o eroare la generarea formularului PDF.');
    } finally {
      setGenerating(false);
    }
  };

  // Print PDF
  const handlePrint = () => {
    if (!pdfBlobUrl) return;
    if (printIframeRef.current) {
      printIframeRef.current.src = pdfBlobUrl;
      printIframeRef.current.onload = () => {
        try {
          printIframeRef.current?.contentWindow?.print();
        } catch (e) {
          window.open(pdfBlobUrl, '_blank')?.print();
        }
      };
    } else {
      window.open(pdfBlobUrl, '_blank');
    }
  };

  // Download PDF
  const handleDownload = () => {
    if (!pdfBlobUrl) return;
    const a = document.createElement('a');
    a.href = pdfBlobUrl;
    const citizenName = `${formData.nume || 'formular'}_${formData.prenume || ''}`.trim();
    a.download = `${template.shortCode}_${citizenName}_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Reset for another document
  const handleResetForAnother = () => {
    const fresh: Record<string, any> = {};
    template.fields.forEach((field) => {
      fresh[field.name] = field.defaultValue || '';
    });
    setFormData(fresh);
    setPdfBlobUrl(null);
    setStep('fill');
  };

  const citizenFields = template.fields.filter((f) => f.section === 'citizen');
  const requestFields = template.fields.filter((f) => f.section === 'request');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* Hidden print iframe */}
      <iframe ref={printIframeRef} className="hidden" title="Print Frame" />

      {/* Top Breadcrumb & Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link
          href="/operator"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-anthracite-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Înapoi la lista de formulare</span>
        </Link>

        {/* Form ShortCode & Badge */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg text-xs font-black bg-anthracite-900 text-white">
            {template.shortCode}
          </span>
          <span className="px-3 py-1 rounded-lg text-xs font-bold bg-aur-100 text-aur-900 border border-aur-200">
            {template.badge}
          </span>
        </div>
      </div>

      {/* Form Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-black text-anthracite-950 tracking-tight">
          {template.title}
        </h1>
        <p className="text-sm font-semibold text-aur-700 mt-1">
          {template.institution}
        </p>
        <p className="text-xs text-gray-500 mt-2">
          {template.description}
        </p>
      </div>

      {/* STEP 1: FILL FORM */}
      {step === 'fill' && (
        <form onSubmit={handleVerify} className="space-y-8">
          {/* SECTION A: DATE CETĂȚEAN */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-aur-100 flex items-center justify-center text-aur-800">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-anthracite-900">
                  1. Date de identificare cetățean
                </h2>
                <p className="text-xs text-gray-500">
                  Introduceți datele din actul de identitate al solicitantului
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {citizenFields.map((field) => (
                <div
                  key={field.name}
                  id={`field-${field.name}`}
                  className={`${
                    field.gridCols === 1
                      ? 'sm:col-span-2 lg:col-span-3'
                      : field.gridCols === 2
                      ? 'sm:col-span-2 lg:col-span-2'
                      : 'col-span-1'
                  }`}
                >
                  <label className="block text-xs font-bold text-anthracite-900 uppercase tracking-wider mb-2">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="text"
                    required={field.required}
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-anthracite-900 focus:outline-none focus:ring-2 focus:ring-aur-400 transition-all ${
                      validationErrors[field.name]
                        ? 'border-red-500 bg-red-50/50'
                        : 'border-gray-300 bg-white focus:border-transparent'
                    }`}
                  />
                  {validationErrors[field.name] && (
                    <p className="text-xs font-bold text-red-600 mt-1">
                      {validationErrors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION B: DATE SOLICITARE */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-anthracite-100 flex items-center justify-center text-anthracite-900">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-anthracite-900">
                  2. Date specifice solicitării
                </h2>
                <p className="text-xs text-gray-500">
                  Detaliile concrete ale cererii administrative
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {requestFields.map((field) => (
                <div
                  key={field.name}
                  id={`field-${field.name}`}
                  className={`${
                    field.gridCols === 1 ? 'sm:col-span-2' : 'col-span-1'
                  }`}
                >
                  <label className="block text-xs font-bold text-anthracite-900 uppercase tracking-wider mb-2">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>

                  {field.type === 'textarea' ? (
                    <textarea
                      rows={field.rows || 4}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-anthracite-900 focus:outline-none focus:ring-2 focus:ring-aur-400 transition-all ${
                        validationErrors[field.name]
                          ? 'border-red-500 bg-red-50/50'
                          : 'border-gray-300 bg-white focus:border-transparent'
                      }`}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      required={field.required}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm font-medium text-anthracite-900 focus:outline-none focus:ring-2 focus:ring-aur-400 focus:border-transparent transition-all"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      required={field.required}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-anthracite-900 focus:outline-none focus:ring-2 focus:ring-aur-400 transition-all ${
                        validationErrors[field.name]
                          ? 'border-red-500 bg-red-50/50'
                          : 'border-gray-300 bg-white focus:border-transparent'
                      }`}
                    />
                  )}

                  {validationErrors[field.name] && (
                    <p className="text-xs font-bold text-red-600 mt-1">
                      {validationErrors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="submit"
              className="px-8 py-4 rounded-2xl bg-anthracite-950 hover:bg-black text-white font-extrabold text-base shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
            >
              <span>VERIFICĂ DATELE</span>
              <Eye className="w-5 h-5 text-aur-400" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: VERIFICATION PREVIEW */}
      {step === 'verify' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-xl space-y-8 animate-fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-aur-100 text-aur-900 border border-aur-200 uppercase">
                Previzualizare și confirmare
              </span>
              <h2 className="text-2xl font-black text-anthracite-950 mt-1">
                Verifică datele înainte de tipărire
              </h2>
            </div>
            <button
              onClick={() => setStep('fill')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-700 transition-colors"
            >
              <Edit3 className="w-4 h-4 text-gray-500" />
              <span>Modifică</span>
            </button>
          </div>

          {/* Citizen Summary Box */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
              <User className="w-4 h-4 text-aur-600" />
              Date de identificare solicitant
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-xs text-gray-500 block">Nume complet:</span>
                <span className="font-bold text-anthracite-950">
                  {formData.nume} {formData.prenume}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">CNP:</span>
                <span className="font-mono font-bold text-anthracite-950">
                  {formData.cnp}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Act identitate:</span>
                <span className="font-bold text-anthracite-950">
                  CI Seria {formData.ci_seria} Nr. {formData.ci_numar}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Localitate & Județ:</span>
                <span className="font-bold text-anthracite-950">
                  {formData.localitate}, {formData.judet}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs text-gray-500 block">Adresă domiciliu:</span>
                <span className="font-bold text-anthracite-950">
                  {formData.adresa}
                </span>
              </div>
              {formData.telefon && (
                <div>
                  <span className="text-xs text-gray-500 block">Telefon:</span>
                  <span className="font-bold text-anthracite-950">{formData.telefon}</span>
                </div>
              )}
            </div>
          </div>

          {/* Request Summary Box */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
              <FileText className="w-4 h-4 text-aur-600" />
              Date cerere ({template.title})
            </h3>
            <div className="space-y-3 text-sm">
              {requestFields.map((field) => {
                const val = formData[field.name];
                if (!val) return null;
                return (
                  <div key={field.name} className="border-b border-gray-200/60 pb-2">
                    <span className="text-xs text-gray-500 block font-medium">
                      {field.label}:
                    </span>
                    <p className="font-bold text-anthracite-950 whitespace-pre-wrap mt-0.5">
                      {val}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Buttons: Modify or Generate */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <button
              onClick={() => setStep('fill')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-gray-300 hover:bg-gray-100 text-anthracite-800 font-bold text-sm transition-colors"
            >
              ← Modifică informațiile
            </button>

            <button
              onClick={handleGeneratePdf}
              disabled={generating}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-aur-500 hover:bg-aur-400 text-black font-black text-base shadow-xl hover:shadow-2xl active:scale-[0.99] disabled:opacity-75 transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Se generează documentul PDF...</span>
                </>
              ) : (
                <>
                  <span>GENEREAZĂ FORMULARUL</span>
                  <FileCheck className="w-5 h-5 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SUCCESS & PRINT */}
      {step === 'success' && pdfBlobUrl && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/90 shadow-2xl space-y-8 animate-fade-in text-center">
          {/* Header */}
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 rounded-3xl bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto mb-4 shadow-sm">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-black text-anthracite-950 tracking-tight">
              Documentul este gata!
            </h2>
            <p className="text-sm font-semibold text-gray-600 mt-1">
              Formularul {template.shortCode} pentru {formData.nume} {formData.prenume} a fost generat în format A4 oficial.
            </p>
          </div>

          {/* Action Buttons: Print, Download, New Form */}
          <div className="flex flex-wrap items-center justify-center gap-4 max-w-xl mx-auto">
            <button
              onClick={handlePrint}
              className="flex-1 min-w-[180px] py-4 px-6 rounded-2xl bg-anthracite-950 hover:bg-black text-white font-extrabold text-base shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-5 h-5 text-aur-400" />
              <span>PRINTEAZĂ</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex-1 min-w-[180px] py-4 px-6 rounded-2xl bg-aur-500 hover:bg-aur-400 text-black font-extrabold text-base shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-5 h-5 stroke-[2.5]" />
              <span>DESCARCĂ PDF</span>
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={handleResetForAnother}
              className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-anthracite-950 px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>GENEREAZĂ ALT DOCUMENT</span>
            </button>
          </div>

          {/* Embedded PDF Preview */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-100 shadow-inner">
            <div className="bg-gray-200 px-4 py-2 text-xs font-bold text-gray-600 flex items-center justify-between">
              <span>Previzualizare document A4</span>
              <span>Gata pentru semnare</span>
            </div>
            <iframe
              src={pdfBlobUrl}
              className="w-full h-[650px] border-0"
              title="Previzualizare PDF"
            />
          </div>
        </div>
      )}
    </div>
  );
}
