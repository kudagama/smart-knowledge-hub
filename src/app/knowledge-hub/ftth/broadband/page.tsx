"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FIBRE_NEW_PACKAGES, FIBRE_OLD_PACKAGES, FIBRE_CATALOG_REVIEW, FIBRE_SOURCES } from '@/data/fibreBroadbandCatalog';
import { Globe, ArrowLeft, ArrowRight, Grid } from 'lucide-react';

export default function FTTHBroadbandPage() {
  const [planView, setPlanView] = useState<'NEW' | 'OLD'>('NEW');

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] overflow-y-auto select-none">
      
      {/* 1. TOP SHAREPOINT BAR */}
      <div className="bg-[#005a9c] text-white px-4 py-2 flex items-center justify-between text-xs shadow-xs shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/knowledge-hub" className="flex items-center gap-1.5 cursor-pointer hover:opacity-80">
            <Grid className="w-4 h-4 text-white" />
            <span className="font-bold tracking-tight text-sm">SharePoint</span>
          </Link>
          <span className="text-xs text-cyan-200">| FTTH Broadband Domain</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="hidden sm:inline text-cyan-100 font-medium">SLT-Mobitel Intranet</span>
          <div className="w-7 h-7 rounded-full bg-cyan-700 border border-cyan-400 flex items-center justify-center font-bold text-[11px] text-white">
            GJ
          </div>
        </div>
      </div>

      {/* 2. BREADCRUMB */}
      <div className="bg-white border-b border-slate-200 px-6 py-2.5 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Link href="/knowledge-hub/ftth" className="text-[#005696] font-bold hover:underline flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to FTTH Services
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/knowledge-hub" className="hover:underline">Knowledge Hub</Link>
          <span className="text-slate-300">/</span>
          <Link href="/knowledge-hub/ftth" className="hover:underline">SLT Fibre</Link>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-[#005696]">Broadband Services</span>
        </div>

      </div>

      {/* 3. HERO BANNER */}
      <div className="relative bg-gradient-to-r from-blue-950 via-[#003B66] to-slate-900 text-white px-8 py-8 overflow-hidden border-b border-blue-800/40">
        <div className="max-w-5xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-400/20 text-cyan-300 border border-cyan-300/30">
              FTTH GPON Optical
            </span>
            <span className="text-xs text-cyan-200">Broadband plans, charges and policy references</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-400/40">
              <Globe className="w-6 h-6 text-cyan-300" />
            </div>
            <span>FTTH Fibre Broadband Packages</span>
          </h1>

          <p className="text-xs text-white/90 max-w-2xl font-medium leading-relaxed">FTTH fibre broadband package rentals, plan speeds, taxes and historical package references.</p>
        </div>
      </div>

      {/* 4. MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-8 space-y-6">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* January 2026 tariff catalog — separate from operational fault procedures. */}
          <section className="space-y-5" aria-label="FTTH Fibre Broadband Packages">
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="flex flex-wrap gap-3 justify-between items-center">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">Fibre Broadband / Plans</p>
                  <h2 className="mt-1 text-xl font-black text-slate-900">Fibre Broadband Packages</h2>
                  <p className="mt-1 text-xs text-slate-600">New January 2026 plans and historical packages are kept separate.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setPlanView('NEW')}
                    className={`rounded-xl px-4 py-2 text-sm font-bold border ${planView==='NEW'?'bg-emerald-700 border-emerald-700 text-white':'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}`}>
                    NEW — 2026 ({FIBRE_NEW_PACKAGES.length})
                  </button>
                  <button type="button" onClick={() => setPlanView('OLD')}
                    className={`rounded-xl px-4 py-2 text-sm font-bold border ${planView==='OLD'?'bg-amber-700 border-amber-700 text-white':'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}`}>
                    OLD / Historical ({FIBRE_OLD_PACKAGES.length})
                  </button>
                </div>
              </div>
              <div className="mt-4 border border-amber-200 bg-amber-50 rounded-xl p-3 text-xs text-amber-950">
                <strong>Reference-only pricing:</strong> Rental values come from the 2026 SLT application form. Composite tax rates come from the supplied SharePoint table.
                Estimated tax-inclusive amounts are NOT verified billed totals. Confirm current prices, entitlements and sale availability with the tariff owner.
              </div>
            </div>
            {planView === 'NEW' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {FIBRE_NEW_PACKAGES.map(plan => (
                  <article key={plan.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                    <div className="flex justify-between items-center gap-2">
                      <span className="rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px] px-2.5 py-1">NEW • JAN 2026</span>
                      <span className="text-[10px] text-slate-500">{plan.type === 'UNLIMITED' ? 'Unlimited lineup' : 'Starter lineup'}</span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900">{plan.name}</h3>
                    <div>
                      <div className="text-2xl font-black text-blue-900">Rs. {plan.baseRentalLkr?.toLocaleString('en-LK')}</div>
                      <p className="text-xs text-slate-500">Monthly rental before tax (2026 form)</p>
                    </div>
                    {plan.downloadMbps != null && plan.uploadMbps != null && (
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3">
                        <p className="mb-2 text-xs font-bold text-slate-600">Published bandwidth</p>
                        <dl className="grid grid-cols-2 gap-3">
                          <div>
                            <dt className="text-xs text-slate-600">Download</dt>
                            <dd className="text-lg font-black text-blue-900">{plan.downloadMbps.toLocaleString('en-LK')} <span className="text-xs font-semibold">Mbps</span></dd>
                          </div>
                          <div>
                            <dt className="text-xs text-slate-600">Upload</dt>
                            <dd className="text-lg font-black text-blue-900">{plan.uploadMbps.toLocaleString('en-LK')} <span className="text-xs font-semibold">Mbps</span></dd>
                          </div>
                        </dl>
                        {(plan.id === 'unlimited-edge' || plan.id === 'unlimited-turbo') && (
                          <p className="mt-2 text-xs text-slate-600">Categorized under 1G</p>
                        )}
                      </div>
                    )}
                    <dl className="space-y-2 border-t border-slate-100 pt-3 text-xs">
                      <div className="flex justify-between gap-3"><dt className="text-slate-600">Composite effective tax</dt><dd className="font-bold">{plan.effectiveCompositeTaxRatePercent}%</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-slate-600">Illustrative tax amount</dt><dd className="font-bold">Rs. {plan.indicativeTaxLkr?.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-slate-600">Illustrative total</dt><dd className="font-bold">Rs. {plan.indicativeTotalLkr?.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}</dd></div>
                    </dl>
                    <p className="text-xs text-amber-800">Current sales status, speeds, quotas and billed total need verification.</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2">
                  <span className="inline-block rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold px-3 py-1">OLD — SALES DISCONTINUED</span>
                  <h3 className="font-black text-slate-900">Historical Fibre Broadband Packages</h3>
                  <p className="text-sm text-slate-700">These packages are explicitly marked as unavailable for new sales in the supplied SharePoint page. Existing customer subscriptions may continue; OLD does not mean all connections were disconnected.</p>
                  <p className="text-xs text-amber-900">Where an old tariff table offers multiple rental versions, prices are left unverified instead of selecting a potentially incorrect amount. Do not promote discontinued packages.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {FIBRE_OLD_PACKAGES.map(plan => (
                    <article key={plan.id} className="rounded-2xl border border-amber-200 bg-white p-5 space-y-3 shadow-sm">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-900">OLD • NO NEW SALES</span>
                        <span className="text-xs text-slate-500">{plan.type.replaceAll('_',' ')}</span>
                      </div>
                      <h3 className="text-base font-black text-slate-900">{plan.name}</h3>
                      <dl className="space-y-1.5 text-xs">
                        <div className="flex justify-between gap-3"><dt className="text-slate-500">Sales withdrawn</dt><dd className="font-bold text-amber-900">{plan.salesDiscontinuedFrom ?? 'Not specified'}</dd></div>
                        <div className="flex justify-between gap-3"><dt className="text-slate-500">Legacy rental</dt><dd className="font-bold">{plan.baseRentalLkr == null ? 'Requires verification' : `Rs. ${plan.baseRentalLkr.toLocaleString('en-LK')}`}</dd></div>
                        {plan.downloadMbps != null && plan.uploadMbps != null && (
                          <div className="flex justify-between gap-3"><dt className="text-slate-500">Published bandwidth</dt><dd className="font-bold">{plan.downloadMbps}/{plan.uploadMbps} Mbps</dd></div>
                        )}
                      </dl>
                      {plan.dataOffering && <p className="rounded-lg bg-blue-50 p-2 text-xs text-blue-900">{plan.dataOffering}</p>}
                      <p className="text-xs text-slate-500">{plan.notes[2] ?? 'Historical SharePoint reference; verify before quoting.'}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
            <div className="text-xs text-slate-600 bg-white border border-slate-200 rounded-xl p-4 space-y-1">
              <p><strong>Catalog status:</strong> {FIBRE_CATALOG_REVIEW.sourceStatus}</p>
              <a href={FIBRE_SOURCES.officialForm2026} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">SLT 2026 connection application form (source of base rentals)</a>
            </div>
          </section>

          <div className="pt-2">
            <Link href="/knowledge-hub/ftth" className="text-xs font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to FTTH Services
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

