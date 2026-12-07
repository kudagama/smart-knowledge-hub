"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {FIBRE_NEW_PACKAGES} from "@/data/fibreBroadbandCatalog";
import {TRIO_PACKAGES} from "@/data/trioPackages";
import {FTTH_VOICE_REFERENCE} from "@/data/ftthVoiceCatalog";
import {PEO_TV_POLICY} from "@/data/peoTvPolicy";
import {ArrowLeft,Calculator,Info,ShieldCheck,ReceiptText} from "lucide-react";

const fibre=FIBRE_NEW_PACKAGES.filter(p=>p.baseRentalLkr!==null);
const voice=FTTH_VOICE_REFERENCE.packages.filter(p=>p.rental.residential!==null&&p.status!=="OLD");
const lkr=(n:number|null|undefined)=>n==null?"Not verified":"Rs. "+n.toLocaleString("en-LK",{minimumFractionDigits:2,maximumFractionDigits:2});
type Selection={kind:"fibre"|"trio"|"voice",id:string};
export default function BillCalculator(){
 const [kind,setKind]=useState<Selection["kind"]>("trio");
 const [itemId,setItemId]=useState("trio-shine");
 const [showDetail,setShowDetail]=useState(true);
 const options=useMemo(()=>kind==="fibre"?fibre.map(p=>({id:p.id,label:p.name,discontinued:false})):
 kind==="voice"?voice.map(p=>({id:p.id,label:p.name,discontinued:false})):
 TRIO_PACKAGES.map(p=>({id:p.id,label:p.name,discontinued:!!p.isDiscontinued})),[kind]);
 const selected=options.some(o=>o.id===itemId)?itemId:options[0]?.id||"";
 const fibrePlan=kind==="fibre"?fibre.find(p=>p.id===selected):undefined;
 const trioPlan=kind==="trio"?TRIO_PACKAGES.find(p=>p.id===selected):undefined;
 const voicePlan=kind==="voice"?voice.find(p=>p.id===selected):undefined;
 const base=trioPlan?.pricing.basePriceWithoutTaxLkr??fibrePlan?.baseRentalLkr??voicePlan?.rental.residential??null;
 const tax=trioPlan?.pricing.totalTaxLkr??fibrePlan?.indicativeTaxLkr??null;
 const total=trioPlan?.pricing.priceWithTaxLkr??fibrePlan?.indicativeTotalLkr??null;
 const inconsistent=trioPlan&&base!==null&&tax!==null&&total!==null&&Math.abs((base+tax)-total)>.02;
 const source=kind==="fibre"?"/knowledge-hub/ftth/broadband":kind==="trio"?"/knowledge-hub/trio":"/knowledge-hub/ftth/voice";
 const breakdown=trioPlan?trioPlan.pricing.taxBreakdown:null;
 const details=trioPlan?.pricing.serviceBreakdowns||[];
 const choose=(value:Selection["kind"])=>{setKind(value);setItemId(value==="trio"?"trio-shine":value==="fibre"?(fibre[0]?.id||""):(voice[0]?.id||""));};
 return <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#080d20] px-3 py-5 text-white sm:px-5 sm:py-9"><div className="mx-auto w-full min-w-0 max-w-6xl">
 <Link href="/knowledge-hub/agent-toolkit" className="inline-flex items-center gap-2 text-sm text-violet-300"><ArrowLeft size={17}/> Agent Toolkit</Link>
 <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-300">Smart PEARL · Reference Calculator</p><h1 className="mt-2 break-words text-2xl font-extrabold min-[370px]:text-3xl sm:text-4xl">Smart Bill Calculator</h1><p className="mt-2 text-slate-400">Explore source-recorded rentals and tax estimates — not a billing engine or customer invoice.</p></div><Calculator size={48} className="text-violet-400"/></div>
 <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"><strong>Demo / Reference only:</strong> Values are from existing KH records, not verified current tariffs. Voice rentals exclude taxes; do not invent totals. Trio and standalone services must NOT be added together (double billing risk). No customer identifiers or billing data are processed.</div>
 <div className="mt-6 grid min-w-0 gap-4 lg:mt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)]">
 <section className="min-w-0 rounded-2xl border border-violet-500/30 bg-[#15213b] p-4 sm:p-6">
  <h2 className="text-xl font-bold">1. Select Service</h2>
  <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-2">{([["trio","Trio"],["fibre","Fibre"],["voice","FTTH Voice"]] as const).map(([id,title])=><button key={id} onClick={()=>choose(id)} className={"min-w-0 rounded-xl border px-1 py-3 text-xs font-bold sm:px-2 sm:text-sm "+(kind===id?"border-violet-300 bg-violet-600":"border-slate-700 bg-[#0d1730]")}>{title}</button>)}</div>
  <label className="mt-6 block text-sm font-semibold" htmlFor="bill-package">Package / Plan</label>
  <select id="bill-package" className="mt-2 w-full min-w-0 rounded-xl border border-slate-600 bg-[#0a1328] p-3 text-sm sm:p-4" value={selected} onChange={e=>setItemId(e.target.value)}>{options.map(o=><option key={o.id} value={o.id}>{o.label}{o.discontinued?" — Discontinued":""}</option>)}</select>
  {trioPlan?.isDiscontinued&&<p className="mt-3 text-sm text-red-300">Discontinued package: reference only, do not offer for new sales.</p>}
  <div className="mt-6 rounded-xl border border-slate-700 bg-[#0c1630] p-5">
   <p className="text-xs tracking-widest text-slate-400">SOURCE-RECORDED BASE MONTHLY RENTAL</p>
   <p className="mt-2 break-all text-2xl font-extrabold text-white sm:text-3xl">{lkr(base)}</p>
   <p className="mt-2 text-xs text-slate-400">{kind==="voice"?"Reference rental only; applicable taxes not verified.":kind==="fibre"?"Pre-tax reference from 2026 catalog.": "Bundle base rental (not standalone broadband/voice/PEO TV combined)."}</p>
  </div>
  <div className="mt-5 flex items-start gap-3 text-sm text-slate-400"><ShieldCheck className="mt-0.5 shrink-0 text-teal-300" size={19}/><p>Billing cycles, pro-rata rental, discounts, overdue balances, add-ons and current commercial approval are outside this demo.</p></div>
 </section>
 <section className="min-w-0 rounded-2xl border border-slate-700 bg-[#111a31] p-4 sm:p-6">
  <h2 className="flex items-center gap-2 text-xl font-bold"><ReceiptText className="text-cyan-300" size={21}/> Monthly Reference Breakdown</h2>
  <dl className="mt-6 space-y-4">
   <div className="flex flex-wrap justify-between gap-2 border-b border-slate-700 pb-3 text-sm"><dt className="text-slate-400">Base rental</dt><dd className="font-bold">{lkr(base)}</dd></div>
   <div className="flex justify-between border-b border-slate-700 pb-3 text-sm"><dt className="text-slate-400">{kind==="voice"?"Tax (unverified)":kind==="fibre"?"Indicative composite tax":"Recorded bundle tax"}</dt><dd className="font-bold">{lkr(tax)}</dd></div>
  </dl>
  <div className="mt-5 rounded-xl border border-violet-500/40 bg-[#1f2a53] p-5"><p className="text-sm text-violet-200">{kind==="voice"?"Tax-inclusive total unavailable":kind==="fibre"?"Estimated tax-inclusive monthly total":"Recorded tax-inclusive bundle price"}</p><p className="mt-2 break-all text-2xl font-extrabold sm:text-4xl">{lkr(total)}</p></div>
  {inconsistent&&<p className="mt-3 rounded-xl border border-red-500/40 p-3 text-sm text-red-200">Source rounding/inconsistency detected. Verify with the approved billing system.</p>}
  {kind==="fibre"&&<p className="mt-3 text-xs text-amber-200">Fibre tax totals are derived with source-provided composite rates. Not an approved tax calculation or invoice.</p>}
  {kind==="trio"&&breakdown&&<div className="mt-5">
    <button onClick={()=>setShowDetail(v=>!v)} className="text-sm font-bold text-cyan-300 underline">{showDetail?"Hide":"Show"} Recorded Tax Components</button>
    {showDetail&&<div className="mt-3 space-y-2 text-sm">{Object.entries(breakdown).map(([name,part])=><div key={name} className="flex justify-between border-b border-slate-800 pb-2"><span className="uppercase text-slate-400">{name} ({part.ratePercentage}%)</span><span>{lkr(part.amountLkr)}</span></div>)}</div>}
    {showDetail&&<p className="mt-3 text-xs text-slate-500">{details.length} source-recorded service allocation lines available in Trio catalog. Do not add allocations to the bundle price again.</p>}
   </div>}
  <Link href={source} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-center text-sm font-bold sm:w-auto">Open Knowledge Hub Source</Link>
 </section>
 </div>
 <div className="mt-6 rounded-xl border border-slate-700 bg-[#101a31] p-5"><h2 className="flex items-center gap-2 font-bold"><Info size={18} className="text-amber-300"/> PEO TV Fees & Add-ons</h2><p className="mt-2 text-sm text-slate-400">Existing-line upgrade reference: {lkr(PEO_TV_POLICY.upgradeCharges[0].amountLkr)} (tax inclusion unspecified). Optional 4-channel HD pack reference: {lkr(PEO_TV_POLICY.additionalHdPack.monthlyRentalLkr)} / month, tax treatment and current availability unverified. These fees are NOT included in the monthly figures above.</p></div>
 <footer className="mt-8 text-xs text-slate-500">Current applicability must be approved by authorized tariff owners before real customer use. Demo calculations are deterministic and do not use an AI model.</footer>
 </div></main>
}
