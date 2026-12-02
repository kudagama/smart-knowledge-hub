import Link from 'next/link';
import { ArrowLeft, CalendarDays, FileText, Phone, ReceiptText, Wifi } from 'lucide-react';
import { MEGALINE_NEW_CONNECTIONS } from '@/data/megalineNewConnections';

const money=(v:number)=>`Rs. ${v.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}`;

export default function MegalineNewConnectionsPage() {
  const data=MEGALINE_NEW_CONNECTIONS;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <header className="bg-[#005a9c] px-6 py-3 text-sm font-bold text-white">
        <Link href="/knowledge-hub">Knowledge Hub</Link> / Megaline / New Connections
      </header>
      <div className="border-b border-slate-200 bg-white px-6 py-3">
        <Link href="/knowledge-hub/megaline" className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Megaline
        </Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-teal-950 to-emerald-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl space-y-2">
          <p className="text-xs font-bold text-emerald-200">Megaline Copper • Commercial Reference</p>
          <h1 className="text-2xl font-black md:text-3xl">Megaline — New Connections</h1>
          <p className="max-w-3xl text-sm text-emerald-100">Voice, broadband, PEO TV, Freedom plans, connection and relocation fees, billing cycles and My Phone terms.</p>
        </div>
      </section>
      <main className="mx-auto max-w-6xl space-y-6 p-5 md:p-8">
        <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <p><strong>Source reference — prices not independently verified as current.</strong> The provided SharePoint text says fee revisions apply from <strong>7 November</strong>, but does not specify the year. The date “02/05/2024” is also preserved as written.</p>
          <p><strong>Payment:</strong> {data.paymentPolicy.text}</p>
          <p>OLD crossed-out values are historical only. Source tax-inclusive amounts are quoted as written; check actual taxes and effective circulars before advising customers.</p>
        </div>
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 p-5"><ReceiptText className="h-5 w-5 text-teal-700"/><h2 className="text-lg font-black">Connection & Relocation Charges</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-xs">
              <thead className="bg-teal-50 text-teal-950"><tr>
                <th scope="col" className="p-3">Package</th><th scope="col" className="p-3">Services / Equipment</th>
                <th scope="col" className="p-3">Connection (without tax)</th><th scope="col" className="p-3">Listed Total (with tax)</th>
                <th scope="col" className="p-3">Relocation</th><th scope="col" className="p-3">OLD charges</th>
              </tr></thead>
              <tbody>{data.packages.map(plan=>(
                <tr key={plan.id} className="border-t border-slate-100 align-top">
                  <td className="p-3 font-bold text-slate-900">{plan.name}{'introducedOn' in plan && <p className="mt-1 font-normal text-slate-500">Introduced 24 Feb 2023</p>}</td>
                  <td className="p-3 text-slate-600">{plan.services}<p className="mt-1 text-slate-500">{plan.equipment}</p></td>
                  <td className="whitespace-nowrap p-3 font-black text-teal-900">{money(plan.chargeWithoutTaxLkr)}</td>
                  <td className="whitespace-nowrap p-3 font-semibold">{money(plan.sourceTotalWithTaxesLkr)}</td>
                  <td className="p-3">{plan.relocationLkr == null ? 'Not specified' : money(plan.relocationLkr)}</td>
                  <td className="p-3 text-slate-500">
                    <span className="block line-through">{money(plan.previousChargeWithoutTaxLkr)} excl. tax</span>
                    {plan.previousTotalWithTaxesLkr != null && <span className="block line-through">{money(plan.previousTotalWithTaxesLkr)} incl. tax</span>}
                    {plan.previousRelocationLkr != null && <span className="block line-through">{money(plan.previousRelocationLkr)} relocation</span>}
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 p-4">
            <a href={data.oldChargesUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-800 underline">Original Old Charges reference (SharePoint access required)</a>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2"><Wifi className="h-5 w-5 text-teal-700"/><h2 className="text-lg font-black">Megaline Freedom Package Conditions</h2></div>
          <p className="text-xs text-slate-600">Freedom Single Play and Double Play (PV) are included in the connection table above, with their 2 GB reference bundle.</p>
          <ul className="grid gap-2 md:grid-cols-2 text-xs text-slate-700">
            {data.freedomConditions.map(term=><li key={term} className="rounded-lg bg-slate-50 p-3">{term}</li>)}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2"><ReceiptText className="h-5 w-5 text-teal-700"/><h2 className="text-lg font-black">Tax Rates — Historical Source Reference</h2></div>
          <p className="text-xs text-amber-900">Source heading says effective 04 June 2022. The displayed component rates are 42.02% (voice/access bearer/PEO TV) and 23.50% (broadband), superseding struck-through 38.41% and 20.36%. These are <strong>not verified current tax rates</strong> or a flat rate for the entire bill.</p>
          <div className="overflow-x-auto"><table className="w-full min-w-[830px] text-center text-xs">
            <thead className="bg-teal-50"><tr><th scope="col" className="p-3 text-left">Megaline Package</th>
              {data.taxReference.headers.map(h=><th scope="col" key={h} className="p-3">{h}</th>)}
            </tr></thead>
            <tbody>{data.taxReference.rows.map(row=><tr key={row.id} className="border-t border-slate-100">
              <th scope="row" className="p-3 text-left font-bold">{row.name}</th>
              {row.rates.map((rate,index)=><td key={index} className="p-3">{rate==null?'N/A':`${rate.toFixed(2)}%`}</td>)}
            </tr>)}</tbody>
          </table></div>
          <a href={data.taxReference.oldTaxHistoryUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-800 underline">SharePoint Old Tax History</a>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-teal-700"/><h2 className="text-lg font-black">Megaline Billing Cycles</h2></div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.billingCycles.map(cycle=><div key={cycle.registration} className="rounded-xl bg-teal-50 p-4">
              <p className="text-xs text-teal-800">Registration: {cycle.registration}</p>
              <p className="mt-2 font-black text-teal-950">Bill: {cycle.billDay}</p>
            </div>)}
          </div>
          <p className="text-xs text-slate-600">{data.billingCycleChange}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2"><Phone className="h-5 w-5 text-teal-700"/><h2 className="text-lg font-black">My Phone — Megaline</h2></div>
          <p className="text-xs text-slate-600">Customer-owned equipment • one-year commitment • source reference rental Rs. {data.myPhone.firstLineRentalLkr} with {data.myPhone.firstLineFreeOnNetMinutes} on-net free minutes (05 Sep 2022).</p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {data.myPhone.packageReference.map(plan=><div key={plan.id} className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-bold">{plan.name}</h3>
              <p className="mt-2 font-black text-teal-900">{money(plan.chargeLkr)}</p>
              <p className="mt-1 text-xs text-slate-500">OLD: <span className="line-through">{money(plan.previousChargeLkr)}</span></p>
            </div>)}
          </div>
          <h3 className="text-sm font-black">Source-listed Early Termination Formulae</h3>
          <div className="grid gap-2 text-xs">
            {Object.entries(data.myPhone.earlyTermination).map(([key,value])=><div key={key} className="rounded-lg bg-amber-50 p-3">
              <span className="font-bold">{key.replace(/([A-Z])/g,' $1')}:</span> {value}
            </div>)}
          </div>
          <ul className="space-y-2 text-xs text-slate-700">
            {data.myPhone.restrictions.map(item=><li key={item}>• {item}</li>)}
          </ul>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            Source distance rule: first {data.myPhone.sourceDistanceRule.withinMeters} m from DP, then Rs. {data.myPhone.sourceDistanceRule.additionalDistancePer100mLkr.toLocaleString('en-LK')} per additional 100 m (since 17 Jun 2022).
            Verify current Megaline distance charges before quotation.
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <a href={data.myPhone.documentsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-800 underline">Required Documents</a>
            <a href={data.myPhone.migrationMatrixUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-800 underline">Migration Matrix</a>
          </div>
        </section>
        <p className="text-xs text-slate-500">These values are taken from the supplied internal Knowledge Hub text and have not been checked against updated official commercial circulars. Fault-reporting details are intentionally excluded.</p>
      </main>
    </div>
  );
}
