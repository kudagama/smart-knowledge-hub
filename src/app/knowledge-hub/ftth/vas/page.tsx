"use client";

import Link from 'next/link';
import { ArrowLeft, ExternalLink, Globe, Smartphone, Sparkles } from 'lucide-react';

const VAS_OPTIONS = [
  {
    name: 'Extra GB / Data Boosters',
    description: 'Additional broadband data quota options for eligible fibre plans, subject to package restrictions and current commercial terms.',
    details: ['Purchase through MySLT app / self-care portal', 'Availability depends on the subscribed broadband plan', 'Verify published bundle volumes and prices before quoting']
  },
  {
    name: 'Public IP Service',
    description: 'Public Dynamic or Static IP service options may be available for eligible Fibre broadband plans.',
    details: ['Customer-facing eligibility and charges require confirmation', 'Static IP inclusion varies by package', 'Some unlimited packages exclude extra services']
  },
  {
    name: 'Value Added Services',
    description: 'Additional eligible broadband options and convenience features available through approved SLT service channels.',
    details: ['Availability varies by plan', 'Refer to current service rules, fees and approved add-ons', 'Check any applicable tax before quoting']
  }
];

export default function FTTHVasPage() {
  return (
    <div className="flex-1 flex flex-col min-h-full bg-[#f4f7f9] overflow-y-auto">
      <header className="bg-[#005a9c] px-5 py-3 text-white text-xs font-bold">
        <Link href="/knowledge-hub" className="hover:underline">Knowledge Hub</Link> / FTTH VAS
      </header>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <Link href="/knowledge-hub/ftth" className="inline-flex items-center gap-1 text-blue-800 text-xs font-bold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to FTTH Services
        </Link>
      </div>
      <section className="bg-gradient-to-r from-amber-950 via-orange-950 to-slate-950 p-8 text-white">
        <div className="max-w-5xl mx-auto space-y-2">
          <div className="flex items-center gap-2"><Sparkles className="w-6 h-6 text-amber-300" /><h1 className="text-2xl md:text-3xl font-black">FTTH Value Added Services</h1></div>
          <p className="text-sm text-amber-100">Product options, eligibility, self-care and commercial reference information.</p>
        </div>
      </section>
      <main className="w-full max-w-5xl mx-auto p-6 md:p-8 space-y-5">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950">
          Pricing and eligibility are plan-dependent. This page is product information only; check approved current package documents before advising a customer.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VAS_OPTIONS.map(option=>(
            <article key={option.name} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                {option.name.includes('Data')?<Smartphone className="w-5 h-5 text-amber-700" />:<Globe className="w-5 h-5 text-amber-700" />}
                <h2 className="text-sm font-black text-slate-900">{option.name}</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{option.description}</p>
              <ul className="space-y-2 text-xs text-slate-700">
                {option.details.map(value=><li key={value} className="flex items-start gap-2"><span className="text-amber-700">•</span><span>{value}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
        <a href="https://myslt.slt.lk" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-3 text-sm font-bold text-blue-800 hover:bg-blue-50">
          MySLT Self-Care <ExternalLink className="w-4 h-4" />
        </a>
      </main>
    </div>
  );
}
