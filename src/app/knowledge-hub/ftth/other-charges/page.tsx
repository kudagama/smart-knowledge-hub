import Link from 'next/link';
import { ArrowLeft, Calculator, Cable, FileText, Plug, RefreshCw, Wrench } from 'lucide-react';
import { FTTH_OTHER_CHARGES } from '@/data/ftthOtherCharges';

const rupees = (amount: number) => `Rs. ${amount.toLocaleString('en-LK', {minimumFractionDigits:2,maximumFractionDigits:2})}`;

function PricingTable({entries}:{entries:ReadonlyArray<{id:string;label:string;amountLkr:number;previousAmountsLkr?:readonly number[];sourceEffectiveDate?:string;condition?:string}>}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead className="bg-slate-100 text-slate-800"><tr>
          <th scope="col" className="p-3">Service / Item</th>
          <th scope="col" className="p-3">Source Charge</th>
          <th scope="col" className="p-3">Historical / Old</th>
          <th scope="col" className="p-3">Effective Date</th>
        </tr></thead>
        <tbody>
          {entries.map(item=>(
            <tr key={item.id} className="border-t border-slate-100 align-top">
              <td className="p-3 font-semibold text-slate-900">{item.label}
                {item.condition && <p className="text-xs mt-1 text-slate-500 font-normal">{item.condition}</p>}
              </td>
              <td className="p-3 font-bold whitespace-nowrap text-blue-900">{rupees(item.amountLkr)}</td>
              <td className="p-3 text-xs text-slate-500">{item.previousAmountsLkr?.length ? item.previousAmountsLkr.map(v=><span key={v} className="line-through block">{rupees(v)}</span>) : '—'}</td>
              <td className="p-3 text-xs text-slate-600">{item.sourceEffectiveDate ?? '29 Nov 2022 source update'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FtthOtherChargesPage() {
  const catalog = FTTH_OTHER_CHARGES;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <div className="bg-[#005a9c] px-6 py-3 text-sm font-bold text-white">
        <Link href="/knowledge-hub">Knowledge Hub</Link> / FTTH / Other Charges
      </div>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <Link href="/knowledge-hub/ftth" className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline"><ArrowLeft className="w-4 h-4"/> Back to FTTH Services</Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-sky-950 to-blue-900 px-6 py-10 text-white">
        <div className="max-w-6xl mx-auto space-y-2">
          <div className="flex items-center gap-2 text-cyan-200 text-xs font-bold"><Calculator className="w-4 h-4" /> FTTH Service Pricing</div>
          <h1 className="text-2xl md:text-3xl font-black">Other Charges — FTTH</h1>
          <p className="text-sm text-blue-100 max-w-2xl">Relocation, reconnection, wiring support and customer-responsible equipment damage charges.</p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto p-5 md:p-8 space-y-6">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950">
          <strong>SharePoint tariff reference:</strong> amounts are taken from user-provided internal material and may be subject to updates or taxes. Crossed-out figures are OLD and must not be used as current prices. Confirm final charges with the authorized tariff owner.
        </div>
        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 flex items-center gap-2"><Cable className="w-5 h-5 text-blue-700"/><h2 className="font-black text-lg">Smartline Relocation Charges</h2></div>
          <PricingTable entries={catalog.relocation} />
          <p className="px-5 pb-5 text-xs text-amber-900">Relocations are covered up to 500 m from DP/FDP; source states Rs. 4,900 for each additional 100 m beyond 500 m. Partial-distance rounding is not specified.</p>
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 flex items-center gap-2"><Wrench className="w-5 h-5 text-blue-700"/><h2 className="font-black text-lg">ONT Configuration & Wiring Support</h2></div>
          <PricingTable entries={catalog.support} />
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 flex items-center gap-2"><RefreshCw className="w-5 h-5 text-blue-700"/><h2 className="font-black text-lg">Reconnection Charges</h2></div>
          <PricingTable entries={catalog.reconnection} />
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 flex items-center gap-2"><Plug className="w-5 h-5 text-blue-700"/><h2 className="font-black text-lg">Customer-Responsible CPE Damage Claims</h2></div>
          <div className="p-5 pt-0">
            <h3 className="font-bold text-sm mb-2">FTTH ONT / Accessories</h3>
            <PricingTable entries={catalog.damageClaims.ont} />
            <h3 className="font-bold text-sm mt-6 mb-2">Cordless Phone / Accessories</h3>
            <PricingTable entries={catalog.damageClaims.cordlessPhone} />
          </div>
          <p className="px-5 pb-3 text-xs text-slate-500">{catalog.damageClaims.notes}</p>
          <div className="px-5 pb-5 flex flex-wrap gap-4 text-xs">
            {catalog.damageClaims.circulars.map(ref=>(
              <a key={ref.label} href={ref.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-blue-800 underline">
                <FileText className="w-3.5 h-3.5"/>{ref.label}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
