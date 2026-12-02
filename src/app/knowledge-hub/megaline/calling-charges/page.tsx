import Link from 'next/link';
import { ArrowLeft, Clock3, Phone, ReceiptText } from 'lucide-react';
import { MEGALINE_CALL_CHARGES } from '@/data/megalineCallCharges';

const money=(n:number)=>n.toFixed(2);

type RateRow={category:string;period:string;single:{on:number;off:number};double:{on:number;off:number};triple:{on:number;off:number}};
function RateTable({rows}:{rows:readonly RateRow[]}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[850px] border-collapse text-xs text-center">
        <thead>
          <tr className="bg-teal-100 text-teal-950">
            <th rowSpan={2} className="border border-teal-200 p-3 text-left">Customer / Time Band</th>
            <th colSpan={2} className="border border-teal-200 p-3">Single Play</th>
            <th colSpan={2} className="border border-teal-200 p-3">Double Play</th>
            <th colSpan={2} className="border border-teal-200 p-3">Triple Play</th>
          </tr>
          <tr className="bg-slate-100">
            {['On-net','Off-net','On-net','Off-net','On-net','Off-net'].map((label,i)=><th key={i} className="border border-slate-200 p-2">{label} (Rs.)</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row,i)=>(
            <tr key={row.category+'-'+row.period} className={i%2?'bg-slate-50':'bg-white'}>
              <th scope="row" className="border border-slate-200 p-3 text-left">
                <strong className="text-teal-800">{row.category}</strong>
                <span className="block mt-1 font-normal text-slate-600">{row.period}</span>
              </th>
              {[row.single.on,row.single.off,row.double.on,row.double.off,row.triple.on,row.triple.off].map((price,j)=>
                <td key={j} className="border border-slate-200 p-3 font-semibold">{money(price)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MegalineCallingChargesPage() {
  const data=MEGALINE_CALL_CHARGES;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <header className="bg-[#005a9c] px-6 py-3 text-sm font-bold text-white">
        <Link href="/knowledge-hub">Knowledge Hub</Link> / Megaline / Calling Charges
      </header>
      <div className="border-b border-slate-200 bg-white px-6 py-3">
        <Link href="/knowledge-hub/megaline" className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Megaline
        </Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-teal-950 to-emerald-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold text-emerald-200"><Phone className="h-4 w-4"/> Voice Tariff Reference</p>
          <h1 className="text-2xl font-black md:text-3xl">Megaline — Calling Charges</h1>
          <p className="max-w-3xl text-sm text-teal-100">Plan A (from 20 January 2017), historic Plan B, legacy Plan C, time bands and migration conditions.</p>
        </div>
      </section>
      <main className="mx-auto max-w-6xl space-y-6 p-5 md:p-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <strong>Tariff verification required.</strong> SharePoint source published 04 November 2024. Historical prices do not establish current 2026 call rates.
          Check authorized current tariffs and taxes before giving customer quotations.
        </div>
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 space-y-1">
            <div className="flex flex-wrap justify-between gap-2">
              <h2 className="text-lg font-black">{data.planA.title}</h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">Effective 20 Jan 2017 • Reference</span>
            </div>
            <p className="text-xs text-slate-600">Home: {data.planA.homeOnNetFreeMinutes} on-net minutes free (source reference). Rates in Rs.</p>
          </div>
          <RateTable rows={data.planA.rows} />
        </section>
        <section className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
          <div className="p-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-black">{data.planB.title}</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900">OLD • Before 20 Jan 2017</span>
          </div>
          <RateTable rows={data.planB.rows} />
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-black"><Clock3 className="h-5 w-5 text-teal-700"/> Active & Leisure Hours — Plans A/B</h2>
          <div className="grid gap-4 md:grid-cols-2 text-xs text-slate-700">
            <div className="rounded-xl bg-teal-50 p-4"><h3 className="font-black mb-2">Active Hours</h3>
              <ul className="list-disc pl-5 space-y-1">{data.timeBandsAB.active.map(x=><li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl bg-slate-50 p-4"><h3 className="font-black mb-2">Leisure Hours</h3>
              <ul className="list-disc pl-5 space-y-1">{data.timeBandsAB.leisure.map(x=><li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-950">
            <strong>Source migration reference:</strong> {data.migration.sourceDescription} The reference says new customers cannot select Plan C.
          </div>
        </section>
        <section className="rounded-2xl border border-amber-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-black">{data.planC.title}</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900">OLD • Not for new customers</span>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-xs">
            Historical monthly rental: Rs. {data.planC.historicalRentalLkr} • Startup charge: Rs. {money(data.planC.successfulCallStartupFeeLkr)} per successful call • Per-second billing (source reference).
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-amber-50"><tr>
                <th scope="col" className="p-3">Call Category</th><th scope="col" className="p-3">Peak (Rs.)</th>
                <th scope="col" className="p-3">Off-peak (Rs.)</th><th scope="col" className="p-3">Discount (Rs.)</th>
              </tr></thead>
              <tbody>{data.planC.categories.map(row=><tr key={row.id} className="border-t border-slate-100">
                <th scope="row" className="p-3">{row.name}</th>
                <td className="p-3">{money(row.peak)}</td>
                <td className="p-3">{money(row.offPeak)}</td>
                <td className="p-3">{money(row.discount)}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            {[
              {label:'Peak',times:data.planC.timeBands.peak},
              {label:'Economy',times:data.planC.timeBands.economy},
              {label:'Discount',times:data.planC.timeBands.discount}
            ].map(group=><div key={group.label} className="rounded-xl bg-slate-50 p-3">
              <h3 className="mb-2 font-black">{group.label}</h3>
              <ul className="list-disc space-y-1 pl-5">{group.times.map(x=><li key={x}>{x}</li>)}</ul>
            </div>)}
          </div>
          <div className="space-y-1 text-xs text-slate-700">
            {data.planC.discountTerms.map(x=><p key={x}>{x}</p>)}
            {data.planC.extraServices.map(x=><p key={x}>{x}</p>)}
          </div>
        </section>
        <p className="text-xs text-slate-500">Source: user-provided SharePoint Megaline Calling Charges page, published 04 November 2024. Commercial reference only; fault-reporting information is excluded.</p>
      </main>
    </div>
  );
}
