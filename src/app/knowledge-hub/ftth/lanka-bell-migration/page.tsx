import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, Home, ShieldCheck } from 'lucide-react';
import { LANKA_BELL_FIBRE_PUBLIC_INFO } from '@/data/lankaBellFibrePublicInfo';

export default function LankaBellFibrePage() {
  const info = LANKA_BELL_FIBRE_PUBLIC_INFO;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <header className="bg-[#005a9c] text-white px-6 py-3 text-sm font-bold">
        <Link href="/knowledge-hub" className="hover:underline">Knowledge Hub</Link> / FTTH / Lanka Bell Migration
      </header>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <Link href="/knowledge-hub/ftth" className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to FTTH Services
        </Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-900 text-white px-6 py-10">
        <div className="max-w-5xl mx-auto space-y-2">
          <p className="text-xs font-bold text-cyan-100">FTTH Customer Migration Reference</p>
          <h1 className="text-2xl md:text-3xl font-black">{info.title}</h1>
          <p className="text-sm text-cyan-100 max-w-3xl">{info.publicSummary}</p>
        </div>
      </section>
      <main className="max-w-5xl mx-auto px-5 py-8 space-y-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <strong>Source dated 20 November 2024:</strong> this is reference information, not a live migration eligibility or tariff lookup.
          Please confirm current availability, allowed packages and applicable charges with SLT before advising a customer.
        </div>
        <section className="grid gap-4 md:grid-cols-2">
          {info.categories.map(category => {
            const Icon = category.id === 'residential' ? Home : Building2;
            return (
              <article key={category.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-blue-800" />
                  <h2 className="text-lg font-black">{category.name}</h2>
                </div>
                <p className="text-sm text-slate-700">{category.description}</p>
                <ul className="space-y-2 text-xs text-slate-600">
                  {category.notes.map(note => <li key={note} className="flex items-start gap-2"><span className="font-black text-blue-700">•</span><span>{note}</span></li>)}
                </ul>
              </article>
            );
          })}
        </section>
        <div className="rounded-2xl border border-blue-200 bg-white p-5 space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-black"><ShieldCheck className="h-5 w-5 text-blue-700" /> Approved Migration Information</h2>
          <p className="text-xs text-slate-600">Package mapping, individual customer eligibility, loyalty benefits and migration processing are available only through authorized internal SLT channels. They are intentionally not published on this page.</p>
          <Link href="/knowledge-hub/ftth/broadband" className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 hover:underline">
            Browse published FTTH broadband references <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
