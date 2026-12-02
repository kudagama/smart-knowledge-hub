import Link from 'next/link';
import { ArrowLeft, BadgeCheck, FileText, Phone, ShieldCheck } from 'lucide-react';
import { FTTH_VIRUSARA } from '@/data/ftthVirusara';

const money=(value:number)=>`Rs. ${value.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}`;

export default function FtthVirusaraPage() {
  const details=FTTH_VIRUSARA;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <header className="bg-[#005a9c] px-6 py-3 text-white text-sm font-bold">
        <Link href="/knowledge-hub">Knowledge Hub</Link> / FTTH / Virusara Varapprasada
      </header>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <Link href="/knowledge-hub/ftth" className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 hover:underline">
          <ArrowLeft className="w-4 h-4"/> Back to FTTH Services
        </Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-emerald-950 to-teal-900 px-6 py-10 text-white">
        <div className="max-w-6xl mx-auto space-y-2">
          <p className="text-xs font-bold text-emerald-100 flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Special Package Reference</p>
          <h1 className="text-2xl md:text-3xl font-black">FTTH Virusara Varapprasada</h1>
          <p className="max-w-3xl text-sm text-emerald-100">Initiation charges, voice call rates, early termination charges and eligibility conditions.</p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto p-5 md:p-8 space-y-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <strong>Source reference — current applicability unverified.</strong> The supplied screenshot does not specify a tariff effective date. Its note about sales ending refers to <em>previous Virusara price plans</em>, not necessarily this revision. Confirm eligibility and current charges before quoting.
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="p-5"><h2 className="text-lg font-black text-slate-900">Fibre Initiation Charges</h2></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm text-left">
              <thead className="bg-emerald-50 text-emerald-950"><tr><th className="p-3" scope="col">Package Type</th><th className="p-3" scope="col">CPE Included</th><th className="p-3 text-right" scope="col">Initiation Charge</th></tr></thead>
              <tbody>
                {details.packageInitiationCharges.map(plan=>(
                  <tr key={plan.id} className="border-t border-slate-100">
                    <td className="p-3 font-bold">{plan.name}</td>
                    <td className="p-3 text-slate-700">{plan.cpe.join(' + ')}</td>
                    <td className="p-3 text-right font-black text-emerald-900">{money(plan.amountLkr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-lg font-black flex items-center gap-2"><Phone className="w-5 h-5 text-teal-700" /> Call Charges</h2>
            <div className="flex justify-between border-b border-slate-100 pb-3"><span className="text-sm text-slate-600">SLT to SLT / On-net</span><strong>{money(details.callCharges.onNetLkr)}</strong></div>
            <div className="flex justify-between"><span className="text-sm text-slate-600">SLT to Other / Off-net</span><strong>{money(details.callCharges.offNetLkr)}</strong></div>
            <p className="text-xs text-amber-900">Billing unit not stated in the source screenshot.</p>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-lg font-black">Early Termination</h2>
            <div className="flex justify-between gap-4 text-sm"><span>Minimum commitment</span><strong>{details.earlyTermination.minimumCommitmentMonths} months</strong></div>
            <div className="flex justify-between gap-4 text-sm"><span>FTTH Voice (per remaining month)</span><strong>{money(details.earlyTermination.ftthVoicePerRemainingMonthLkr)}</strong></div>
            <div className="flex justify-between gap-4 text-sm"><span>PEO TV (one-time)</span><strong>{money(details.earlyTermination.peoTvOneTimeLkr)}</strong></div>
          </section>
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center gap-2"><FileText className="w-5 h-5 text-teal-700"/><h2 className="font-black text-lg">Conditions & CRM Requirements</h2></div>
          <ul className="space-y-3 text-sm text-slate-700">
            {details.conditions.map(condition=>(
              <li key={condition} className="flex items-start gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"/>
                <span>{condition}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-slate-100 pt-3 text-xs text-slate-500">Reference-specific PEO TV rental: {money(details.peoTvExistingPackageMonthlyRentalLkr)} per month; verify current availability before quoting.</p>
        </section>
      </main>
    </div>
  );
}
