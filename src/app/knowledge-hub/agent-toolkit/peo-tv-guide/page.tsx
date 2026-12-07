"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {PEO_TV_POLICY} from "@/data/peoTvPolicy";
import {ArrowLeft,Search,Tv,BookOpen,ShieldAlert,ExternalLink} from "lucide-react";

const POLICY=PEO_TV_POLICY;
type Entry={id:string;name:string;number:number;group:string;status:string;note:string};
const channels:Entry[]=[
 ...POLICY.additionalHdPack.channelsListed.map(c=>({id:"hd-"+c.number,name:c.name,number:c.number,group:"HD Optional",status:"Reference only",note:"Source lists this as an optional add-on; current availability and pack eligibility must be checked."})),
 ...POLICY.endedPromotion.channels.map(c=>({id:"historic-"+c.number,name:c.name,number:c.number,group:"Historical promotion",status:"Promotion ended",note:"Historical free promotion ended on 30 September 2021. Do not present as currently free."})),
 {id:"siyatha-145",name:POLICY.siyathaHd.name,number:POLICY.siyathaHd.channel,group:"Other HD",status:"Reference only",note:"Source says included for Smartline; confirm current lineup and account eligibility."},
 ...POLICY.starSports.channels.map(n=>({id:"sports-"+n,name:"Star Sports HD (source channel "+n+")",number:n,group:"Sports HD",status:"Unverified availability",note:"Source gives channel numbers but does not verify current pack/channel name mapping."})),
 ...POLICY.aLaCarte.filter(c=>!POLICY.starSports.channels.some(n=>Number(n)===Number(c.channel))).map(c=>({id:"ala-"+c.channel,name:"A-la-carte channel "+c.channel,number:c.channel,group:"A-la-carte",status:"Channel name not supplied",note:"Source supplies channel number and a reference charge only. Name and availability require confirmation."}))
];
const money=(n:number)=>"Rs. "+n.toLocaleString("en-LK",{minimumFractionDigits:2,maximumFractionDigits:2});
export default function PeoTvGuide(){
 const [query,setQuery]=useState("");const [group,setGroup]=useState("All");const [panel,setPanel]=useState<"channels"|"fees"|"features">("channels");
 const groups=["All",...Array.from(new Set(channels.map(c=>c.group)))];
 const results=useMemo(()=>channels.filter(c=>(group==="All"||c.group===group)&&(c.name.toLowerCase().includes(query.toLowerCase())||String(c.number).includes(query.trim()))),[query,group]);
 return <main className="min-h-screen bg-[#080d20] text-white px-5 py-9"><div className="mx-auto max-w-6xl">
  <Link href="/knowledge-hub/agent-toolkit" className="inline-flex items-center gap-2 text-sm text-violet-300"><ArrowLeft size={17}/> Agent Toolkit</Link>
  <header className="mt-6 flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Smart PEARL · Source-linked Reference</p><h1 className="mt-2 text-4xl font-extrabold">PEO TV Guide</h1><p className="mt-2 max-w-3xl text-sm text-slate-400">Search the specific source-listed channel references and explore connection policies, add-ons and service features.</p></div><Tv className="text-violet-400" size={48}/></header>
  <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"><strong>Partial reference, not a complete channel lineup.</strong> The KH source does not include a verified full channel-by-package list. These are only the {channels.length} source-referenced entries; their current names, channel numbers, fees and availability require authorized checking. No fabricated 167-channel catalogue.</div>
  <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide/local-matrix" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-400/40 bg-gradient-to-r from-[#123a40] to-[#20204b] px-5 py-4 text-white hover:border-teal-300"><span><strong className="block text-lg">📊 Explore Your Channel Matrix Locally</strong><span className="mt-1 block text-xs text-slate-200">Import a tab-delimited PEO TV matrix from your device to search and compare packages. No raw matrix included in public code.</span></span><span className="rounded-lg bg-teal-500/20 px-4 py-2 text-sm font-bold text-teal-200">OPEN EXPLORER ↗</span></Link>
  <nav className="mt-6 flex flex-wrap gap-2">{([["channels","Channel Lookup"],["fees","Charges & Policies"],["features","Service Features"]] as const).map(([id,title])=><button onClick={()=>setPanel(id)} key={id} className={"rounded-xl border px-4 py-3 text-sm font-bold "+(panel===id?"border-violet-400 bg-violet-600/30":"border-slate-700 bg-[#111b32]")}>{title}</button>)}</nav>
  {panel==="channels"&&<section className="mt-6 rounded-2xl border border-slate-700 bg-[#121c33] p-5">
   <div className="grid gap-3 md:grid-cols-[1fr_250px]"><label className="relative"><span className="sr-only">Search channels</span><Search size={18} className="absolute left-4 top-4 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value.slice(0,80))} placeholder="Search channel name or number…" className="w-full rounded-xl border border-slate-600 bg-[#0a1227] py-4 pl-11 pr-3 text-sm"/></label>
   <select aria-label="Filter channel group" value={group} onChange={e=>setGroup(e.target.value)} className="rounded-xl border border-slate-600 bg-[#0a1227] p-3 text-sm">{groups.map(g=><option key={g}>{g}</option>)}</select></div>
   <div className="mt-4 text-xs text-slate-400">{results.length} source-listed reference entries · not current full PEO TV availability</div>
   <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{results.map(c=><article key={c.id} className="rounded-xl border border-violet-500/30 bg-[#0c152b] p-4">
    <div className="flex justify-between gap-3"><span className="text-xs font-bold uppercase tracking-wider text-cyan-300">{c.group}</span><span className="text-xs text-amber-200">{c.status}</span></div>
    <div className="mt-3 flex items-center gap-3"><span className="rounded-lg bg-violet-600/30 px-3 py-2 text-lg font-black text-violet-200">{c.number}</span><h3 className="font-bold">{c.name}</h3></div><p className="mt-3 text-xs leading-5 text-slate-400">{c.note}</p>
   </article>)}</div>
   {results.length===0&&<p className="mt-5 rounded-lg border border-amber-500/30 p-4 text-sm text-amber-200">No confirmed source reference for that query. Do not guess channel positions.</p>}
  </section>}
  {panel==="fees"&&<section className="mt-6 grid gap-4 md:grid-cols-2">
   <article className="rounded-2xl border border-slate-700 bg-[#121c33] p-5"><h2 className="text-xl font-bold">Connection & Upgrade Reference</h2>
    <div className="mt-4 space-y-3">{POLICY.upgradeCharges.map(item=><div key={item.id} className="rounded-xl border border-slate-700 p-3"><h3 className="font-bold">{item.name}</h3><p className="mt-1 text-2xl font-bold text-violet-300">{money(item.amountLkr)}</p><p className="mt-1 text-xs text-amber-200">{item.taxStatus}</p></div>)}{POLICY.newConnectionCharges.map(item=><div key={item.id} className="rounded-xl border border-slate-700 p-3"><h3 className="font-bold">{item.name}</h3><p className="mt-1 text-lg text-white">{money(item.amountLkr)}</p><p className="mt-1 text-xs text-slate-400">New connection reference · confirm tax and applicability</p></div>)}</div>
   </article>
   <article className="rounded-2xl border border-slate-700 bg-[#121c33] p-5"><h2 className="text-xl font-bold">Optional Features & Policies</h2>
   <div className="mt-4 space-y-4 text-sm">
    <p className="rounded-xl border border-violet-500/30 p-4"><strong>4-Channel HD Pack</strong><span className="mt-1 block text-2xl font-bold text-violet-300">{money(POLICY.additionalHdPack.monthlyRentalLkr)} / month</span><span className="mt-1 block text-xs text-slate-400">Source reference only; eligibility, availability and taxes to verify.</span></p>
    <p><strong>Minimum commitment:</strong> {POLICY.commitment.months} months in supplied reference.</p>
    <p><strong>Early termination:</strong> {money(POLICY.earlyTermination.amountLkr)} {POLICY.earlyTermination.basis} — policy confirmation required.</p>
    <p><strong>Historical promotion:</strong> HBO/KBS free offer expired 30 September 2021.</p>
    <p className="text-amber-200">Historical PEO TV tax reference of {POLICY.additionalTerms.peoTvTaxReferencePercent}% must NOT be treated as today's rate.</p>
   </div></article>
  </section>}
  {panel==="features"&&<section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{POLICY.serviceFeatures.map(f=><article key={f.name} className="rounded-2xl border border-slate-700 bg-[#121c33] p-5"><BookOpen size={20} className="text-cyan-300"/><h2 className="mt-3 text-lg font-bold">{f.name}</h2><p className="mt-2 text-sm text-slate-400">{f.description}</p></article>)}</section>}
  <div className="mt-6 flex flex-wrap gap-4 text-sm"><a href={POLICY.packageCatalogUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 font-bold">Check Official Package Catalogue <ExternalLink size={15}/></a><Link href="/knowledge-hub/ftth/peo-tv" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-3">View KH PEO TV Page</Link></div>
  <footer className="mt-6 flex items-start gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500"><ShieldAlert size={17}/> Public synthetic demo only. Do not use internal customer data or issue unapproved tariff quotations based on these historical reference records.</footer>
 </div></main>;
}
