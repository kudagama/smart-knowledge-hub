"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Globe, Layers, Phone, Search, Tv, X, Zap, ReceiptText } from 'lucide-react';

// FTTH service catalog only. Fault triage and trouble-ticket workflows live
// in the dedicated fault-reporting knowledge area, not these product pages.
const FTTH_CARDS = [
  {
    id: 'voice',
    title: 'Voice',
    subtitle: 'Voice plans & tariffs',
    desc: 'Residential and business voice rentals, unlimited voice packages and migration policies.',
    route: '/knowledge-hub/ftth/voice',
    icon: Phone,
    accent: 'text-teal-700 bg-teal-50 border-teal-200',
    features: ['Residential / Business Rentals', 'Unlimited Voice Plans', 'My Phone Migration Terms']
  },
  {
    id: 'broadband',
    title: 'Broadband',
    subtitle: 'Fibre internet packages',
    desc: '2026 fibre broadband packages, published speeds, composite tax references, and historical plans.',
    route: '/knowledge-hub/ftth/broadband',
    icon: Globe,
    accent: 'text-sky-700 bg-sky-50 border-sky-200',
    features: ['NEW January 2026 Plans', 'OLD / Historical Packages', 'Published Speeds', 'Charges & Tax References']
  },
  {
    id: 'peo-tv',
    title: 'PEO TV',
    subtitle: 'IPTV packages & connections',
    desc: 'PEO TV startup, new connection and upgrade charges, extra connections, channel packages, and TV app features.',
    route: '/knowledge-hub/ftth/peo-tv',
    icon: Tv,
    accent: 'text-purple-700 bg-purple-50 border-purple-200',
    features: ['New & Upgrade Charges', 'Smartline Additional Connections', 'HD Channels & App Features', 'OLD Installment Offers']
  },
  {
    id: 'trio',
    title: 'Trio Bundles',
    subtitle: 'Voice + Broadband + TV',
    desc: 'Trio Shine, Vibe+, Vibe and historical packages, with bundled allowances and tax references.',
    route: '/knowledge-hub/trio',
    icon: Layers,
    accent: 'text-amber-800 bg-amber-50 border-amber-200',
    features: ['Trio Shine', 'Trio Vibe / Vibe+', 'Bundled Benefits', 'Rental & Tax References']
  },
  {
    id: 'virusara-varapprasada',
    title: 'Virusara Varapprasada',
    subtitle: 'Special FTTH Package',
    desc: 'Virusara Triple Play / Double Play initiation charges, voice tariffs, early termination, PEO TV rental and eligibility requirements.',
    route: '/knowledge-hub/ftth/virusara-varapprasada',
    icon: Phone,
    accent: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    features: ['Rs. 8,000 Source Initiation Charges', 'On-net / Off-net Rates', 'Termination & Commitment', 'CRM Eligibility Conditions']
  },
  {
    id: 'old-call-charges',
    title: 'Old Call Charges',
    subtitle: 'Before 20 January 2017',
    desc: 'Historical FTTH voice call tariffs for Double Play and Triple Play, Residential and Business, plus active/leisure time definitions.',
    route: '/knowledge-hub/ftth/old-call-charges',
    icon: Phone,
    accent: 'text-amber-800 bg-amber-50 border-amber-200',
    features: ['OLD: Before 20 Jan 2017', 'On-net / Off-net Tariffs', 'Residential / Business Charges', 'Active & Leisure Hours']
  },
  {
    id: 'lanka-bell-migration',
    title: 'Lanka Bell Migration',
    subtitle: 'Lanka Bell to SLT Fibre',
    desc: 'Reference information for eligible Lanka Bell residential, Enterprise and SME customers migrating to SLT Fibre services.',
    route: '/knowledge-hub/ftth/lanka-bell-migration',
    icon: ArrowRight,
    accent: 'text-sky-800 bg-sky-50 border-sky-200',
    features: ['Residential Migration Overview', 'Enterprise & SME Eligibility', 'Applicable Connection Rules', 'Authorized Package Verification']
  },
  {
    id: 'other-charges',
    title: 'Other Charges',
    subtitle: 'Relocation & Service Fees',
    desc: 'FTTH relocation, reconnection, extra-distance charges, ONT reconfiguration and customer equipment damage claims.',
    route: '/knowledge-hub/ftth/other-charges',
    icon: ReceiptText,
    accent: 'text-rose-700 bg-rose-50 border-rose-200',
    features: ['Smartline Relocation Charges', 'ONT & Wiring Support', 'Reconnection Charges', 'CPE Damage Claim Tariffs']
  },
  {
    id: 'vas',
    title: 'VAS',
    subtitle: 'Value-added services',
    desc: 'Additional data products, service options, and customer-facing add-on policies.',
    route: '/knowledge-hub/ftth/vas',
    icon: Zap,
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    features: ['Extra GB & Data Add-ons', 'IP Service Options', 'VAS Charges & Policies']
  }
];

export default function FTTHPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const q = searchQuery.toLowerCase().trim();
  const filtered = FTTH_CARDS.filter(card =>
    [card.title, card.subtitle, card.desc, ...card.features]
      .some(value => value.toLowerCase().includes(q))
  );

  return (
    <div className="flex-1 flex flex-col min-h-full bg-[#f4f7f9] overflow-y-auto">
      <header className="bg-[#005a9c] text-white px-5 py-3 flex flex-wrap gap-3 justify-between items-center">
        <Link href="/knowledge-hub" className="font-black text-sm">Knowledge Hub</Link>
        <span className="text-xs text-cyan-100">SLT Fibre (FTTH) • Service Catalog</span>
      </header>

      <div className="bg-white border-b border-slate-200 px-6 py-3 text-xs">
        <Link href="/knowledge-hub" className="inline-flex items-center gap-1.5 text-blue-800 hover:underline font-bold">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Knowledge Hub
        </Link>
      </div>

      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-950 text-white px-6 py-10">
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="flex items-center gap-2 text-xs text-cyan-200">
            <BookOpen className="w-4 h-4" /> Products, Rates & Service Policies
          </div>
          <h1 className="text-3xl font-black">SLT Fibre — Services & Packages</h1>
          <p className="text-sm text-cyan-100 max-w-3xl">
            Browse FTTH Voice, Broadband, PEO TV, Trio bundles, other charges and value-added services.
            This catalog covers product information and charges only; fault reporting is managed separately.
          </p>
        </div>
      </section>

      <main className="w-full max-w-6xl mx-auto p-5 md:p-8 space-y-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <label htmlFor="ftth-category-search" className="block text-xs font-black text-slate-800 mb-2">Search FTTH Service Categories</label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input id="ftth-category-search" type="search" value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              placeholder="Search packages, charges, old plans, policies..."
              className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-sky-400" />
            {searchQuery && <button type="button" aria-label="Clear search" onClick={()=>setSearchQuery('')} className="absolute right-3 top-3 text-slate-500"><X className="w-4 h-4" /></button>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(card => {
            const Icon = card.icon;
            return (
              <Link key={card.id} href={card.route}
                className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all">
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl border p-3 ${card.accent}`}><Icon className="w-6 h-6" /></div>
                  <div><h2 className="text-lg font-black text-slate-950">{card.title}</h2><p className="text-xs text-slate-500">{card.subtitle}</p></div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mt-4">{card.desc}</p>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  {card.features.map(feature => <li key={feature} className="flex items-start gap-2"><span className="text-emerald-700 font-bold">✓</span><span>{feature}</span></li>)}
                </ul>
                <div className="mt-auto pt-5 flex items-center justify-between text-sm font-black text-blue-800">
                  View {card.title} Information <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
        {filtered.length === 0 && <p className="text-center text-sm text-slate-600 py-8">No matching service categories.</p>}
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
          Historical tariffs and promotions are marked for reference. Verify active offers, prices and government taxes with the authorized product team before quoting customers.
        </p>
      </main>
    </div>
  );
}
