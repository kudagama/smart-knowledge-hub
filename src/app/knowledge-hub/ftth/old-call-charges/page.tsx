import Link from 'next/link';
import { ArrowLeft, Phone } from 'lucide-react';
import { FTTH_OLD_CALL_CHARGES } from '@/data/ftthOldCallCharges';

const format = (amount:number) => amount.toFixed(2);

export default function FtthOldCallChargesPage() {
  const catalog = FTTH_OLD_CALL_CHARGES;
  return (
    <div className="min-h-full bg-[#f4f7f9] text-slate-900">
      <header className="bg-[#005a9c] text-white px-6 py-3 text-sm font-bold">
        <Link href="/knowledge-hub">Knowledge Hub</Link> / FTTH / Old Call Charges
      </header>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <Link href="/knowledge-hub/ftth" className="inline-flex items-center gap-2 text-xs font-bold text-blue-800 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to FTTH Services
        </Link>
      </div>
      <section className="bg-gradient-to-r from-slate-950 via-amber-900 to-amber-800 px-6 py-10 text-white">
        <div className="max-w-6xl mx-auto space-y-2">
          <p className="text-xs font-bold flex items-center gap-2 text-amber-100"><Phone className="w-4 h-4" /> Historical Voice Tariff</p>
          <h1 className="text-2xl md:text-3xl font-black">{catalog.title}</h1>
          <p className="text-sm text-amber-100">Original Double Play and Triple Play residential and business call charges, with voice active/leisure hours.</p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto p-5 md:p-8 space-y-5">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
          <strong>OLD — historical reference only.</strong> These values apply to the period before 20 January 2017 and must not be presented as current billing rates.
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Old Call Charges (Before 20th January 2017)</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[990px] border-collapse border border-slate-300 text-center text-xs">
              <thead>
                <tr className="bg-lime-100"><th scope="colgroup" colSpan={9} className="border border-slate-300 p-3 text-base font-black">Old Call Charges — Before 20th January 2017</th></tr>
                <tr className="bg-slate-100">
                  <th rowSpan={3} scope="col" className="border border-slate-300 p-3 text-left">Call Type</th>
                  <th colSpan={4} scope="colgroup" className="border border-slate-300 p-3">Double Play</th>
                  <th colSpan={4} scope="colgroup" className="border border-slate-300 p-3 bg-rose-100">Triple Play</th>
                </tr>
                <tr className="bg-slate-50">
                  <th colSpan={2} scope="colgroup" className="border border-slate-300 p-2">Residential</th>
                  <th colSpan={2} scope="colgroup" className="border border-slate-300 p-2">Business</th>
                  <th colSpan={2} scope="colgroup" className="border border-slate-300 p-2 bg-rose-50">Residential</th>
                  <th colSpan={2} scope="colgroup" className="border border-slate-300 p-2 bg-rose-50">Business</th>
                </tr>
                <tr className="bg-slate-50">
                  {['Active Hrs.','Leisure Hrs.','Up to 3rd min.','Beyond 3rd min.','Active Hrs.','Leisure Hrs.','Up to 3rd min.','Beyond 3rd min.'].map((heading,index)=>
                    <th scope="col" key={index} className="border border-slate-300 p-2">{heading}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {catalog.rates.map(row=>(
                  <tr key={row.id}>
                    <th scope="row" className="border border-slate-300 bg-amber-50 p-3 text-left font-bold">{row.label}</th>
                    {[
                      row.doublePlay.residential.active,row.doublePlay.residential.leisure,
                      row.doublePlay.business.upToThirdMinute,row.doublePlay.business.beyondThirdMinute,
                      row.triplePlay.residential.active,row.triplePlay.residential.leisure,
                      row.triplePlay.business.upToThirdMinute,row.triplePlay.business.beyondThirdMinute
                    ].map((charge,i)=>(
                      <td key={i} className="border border-slate-300 p-3 font-semibold">{format(charge)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 text-xs text-slate-800">
            <h3 className="font-black">Active Hours for Voice</h3>
            <ul className="list-disc pl-5 space-y-1">{catalog.activeHours.map(value=><li key={value}>{value}</li>)}</ul>
            <h3 className="font-black">Leisure Hours for Voice</h3>
            <ul className="list-disc pl-5 space-y-1">{catalog.leisureHours.map(value=><li key={value}>{value}</li>)}</ul>
          </div>
        </section>
        <p className="text-xs text-slate-500">{catalog.caveat}</p>
      </main>
    </div>
  );
}
