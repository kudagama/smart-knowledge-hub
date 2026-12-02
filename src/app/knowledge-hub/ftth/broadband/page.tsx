"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FIBRE_NEW_PACKAGES, FIBRE_OLD_PACKAGES, FIBRE_CATALOG_REVIEW, FIBRE_SOURCES } from '@/data/fibreBroadbandCatalog';
import {
  Globe,
  Wifi,
  Zap,
  Server,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Wrench,
  ShieldCheck,
  Grid
} from 'lucide-react';

export default function FTTHBroadbandPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [planView, setPlanView] = useState<'NEW' | 'OLD'>('NEW');

  const ttLosRed = `SERVICE: FTTH Broadband
FAULT: LOS Indicator Red / Optical Signal Lost
PRE-CHECKS: Verified subscriber account on LDAP. GB Portal Rx power unavailable (Rx < -27 dBm).
ACTION: Dispatch Direct Trouble Ticket to AREA-CPE-MTCE for outdoor fiber cut restoration.`;

  const ttWifi = `SERVICE: FTTH Broadband
FAULT: Wi-Fi Not Working (PON Indicator Steady Green)
PRE-CHECKS: WLAN LED checked. SSIDs visible, but authentication failing. Router restarted.
ACTION: Dispatch Trouble Ticket to CEN-CSC-TECH under Broadband Service.`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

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
        <div className="flex items-center gap-2">
          <Link
            href="/knowledge-hub/faq/ftth"
            className="px-2.5 py-1 rounded bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 font-bold text-[11px] flex items-center gap-1 transition-colors"
          >
            <HelpCircle className="w-3 h-3 text-[#005696]" />
            <span>Open FTTH FAQs</span>
          </Link>
        </div>
      </div>

      {/* 3. HERO BANNER */}
      <div className="relative bg-gradient-to-r from-blue-950 via-[#003B66] to-slate-900 text-white px-8 py-8 overflow-hidden border-b border-blue-800/40">
        <div className="max-w-5xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-400/20 text-cyan-300 border border-cyan-300/30">
              FTTH GPON Optical
            </span>
            <span className="text-xs text-cyan-200">1Gbps Dual-Band Wi-Fi 6 &amp; Optical Triage</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-400/40">
              <Globe className="w-6 h-6 text-cyan-300" />
            </div>
            <span>FTTH Broadband (High-Speed GPON &amp; Wi-Fi)</span>
          </h1>

          <p className="text-xs text-cyan-100/90 max-w-2xl font-medium leading-relaxed">
            Troubleshooting for Wi-Fi not working, speed degradation, Fair Usage Policy (FUP) throttling, LOS Red fiber cut alarms, and ONT router hardware replacement.
          </p>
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

          {/* 4 High-Frequency Decision Trees Quick Launch */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#005696]" />
                <span>Interactive Troubleshooting Decision Trees</span>
              </h3>
              <span className="text-xs text-slate-400 font-semibold">Visual Step-by-Step SOPs</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <Link
                href="/knowledge-hub/faq/ftth/wifi-not-working"
                className="p-4 rounded-xl bg-white border border-emerald-200 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      <Wifi className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      PON Steady
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-slate-900 group-hover:text-[#005696] transition-colors">
                    Wi-Fi Not Working
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    WLAN LED diagnostics, SSID config, client throughput, and CEN-CSC-TECH escalation.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:underline">
                  <span>Open Flowchart</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                href="/knowledge-hub/faq/ftth/browsing-slow"
                className="p-4 rounded-xl bg-white border border-blue-200 hover:border-blue-500 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#005696] flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-black uppercase text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Speed / FUP
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-slate-900 group-hover:text-[#005696] transition-colors">
                    Browsing Slow
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    TR-069 ACS channel inspection, quota verification, Extra GB booster, and Default WG.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#005696] group-hover:underline">
                  <span>Open Flowchart</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                href="/knowledge-hub/faq/ftth/pon-los-indicator"
                className="p-4 rounded-xl bg-white border border-rose-200 hover:border-rose-500 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center">
                      <Zap className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-black uppercase text-rose-800 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      Fiber Cut
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-slate-900 group-hover:text-rose-600 transition-colors">
                    PON / LOS Indicator
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    LOS Red blinking alarm, optical power drop, and Direct Trouble Ticket to AREA-CPE-MTCE.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rose-700 group-hover:underline">
                  <span>Open Flowchart</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                href="/knowledge-hub/faq/ftth/ont-not-working"
                className="p-4 rounded-xl bg-white border border-amber-200 hover:border-amber-500 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
                      <Server className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-black uppercase text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Hardware Fault
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-slate-900 group-hover:text-amber-700 transition-colors">
                    ONT Router Dead
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Power supply check, charger verification, restart sequence, and field technician dispatch.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-800 group-hover:underline">
                  <span>Open Flowchart</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>
          </div>

          {/* Standard Trouble Ticket Template Display */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-sm space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="font-mono text-xs font-bold text-cyan-300">
                Standard C-Log Trouble Ticket: FTTH LOS Red (Optical Signal Lost)
              </span>
              <button
                onClick={() => copyToClipboard(ttLosRed, 'tt-los')}
                className="px-3 py-1 bg-[#005696] hover:bg-[#0070ba] text-white text-xs rounded-lg font-bold flex items-center gap-1.5 transition-colors"
              >
                {copiedId === 'tt-los' ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
                <span>{copiedId === 'tt-los' ? 'Copied!' : 'Copy TT'}</span>
              </button>
            </div>
            <pre className="text-lime-300 font-mono text-xs leading-relaxed whitespace-pre-wrap">
              {ttLosRed}
            </pre>
          </div>

          {/* Navigation link */}
          <div className="flex items-center justify-between pt-2">
            <Link
              href="/knowledge-hub/ftth"
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to FTTH Domains</span>
            </Link>

            <Link
              href="/knowledge-hub/faq/ftth"
              className="px-4 py-2 rounded-xl bg-[#005696] hover:bg-[#004780] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>View FTTH FAQs Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

