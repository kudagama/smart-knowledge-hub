"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {PEO_TV_POLICY} from "@/data/peoTvPolicy";
import {PEO_EXCEL_SNAPSHOT} from "@/data/peoExcelSnapshot";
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
 const [query,setQuery]=useState("");const [group,setGroup]=useState("All");const [panel,setPanel]=useState<"catalog"|"channels"|"fees"|"features">("catalog");
 const [packageIndex,setPackageIndex]=useState(5);
 const [filter,setFilter]=useState("all");
 const [compareIndex,setCompareIndex]=useState<number|null>(null);
 const catalog=useMemo(()=>PEO_EXCEL_SNAPSHOT.channels.filter(c=>{
  const value=c.availability[packageIndex]||"";
  const allowed=filter==="all"||(filter==="included"?value.includes("✔"):filter==="extra"?/Rs\\.?|Bouquet/i.test(value):!value.includes("✔")&&!/Rs\\.?|Bouquet/i.test(value));
  const q=query.trim().toLowerCase();return allowed&&(!q||c.name.toLowerCase().includes(q)||String(c.number).includes(q));
 }),[query,packageIndex,filter]);
 const groups=["All",...Array.from(new Set(channels.map(c=>c.group)))];
 const results=useMemo(()=>channels.filter(c=>(group==="All"||c.group===group)&&(c.name.toLowerCase().includes(query.toLowerCase())||String(c.number).includes(query.trim()))),[query,group]);
 return <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#080d20] px-3 py-5 text-white sm:px-5 sm:py-9"><div className="mx-auto w-full min-w-0 max-w-6xl">
  <Link href="/knowledge-hub/agent-toolkit" className="inline-flex items-center gap-2 text-sm text-violet-300"><ArrowLeft size={17}/> Agent Toolkit</Link>
  <header className="mt-6 flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Smart PEARL · Source-linked Reference</p><h1 className="mt-2 break-words text-2xl font-extrabold min-[370px]:text-3xl sm:text-4xl">PEO TV Guide</h1><p className="mt-2 max-w-3xl text-sm text-slate-400">Search the specific source-listed channel references and explore connection policies, add-ons and service features.</p></div><Tv className="text-violet-400" size={48}/></header>
  <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"><strong>Excel snapshot: 167 rows across 12 PEO packages.</strong> Prices, package inclusion and channel names are from a user-supplied reference matrix. This is NOT a verified live tariff or current channel-availability feed; operational remarks are excluded. Only share this public catalogue if authorized. No fabricated 167-channel catalogue.</div>
  <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide/local-matrix" className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-400/40 bg-gradient-to-r from-[#123a40] to-[#20204b] px-5 py-4 text-white hover:border-teal-300"><span><strong className="block text-lg">📊 Explore Your Channel Matrix Locally</strong><span className="mt-1 block text-xs text-slate-200">Import a tab-delimited PEO TV matrix from your device to search and compare packages. No raw matrix included in public code.</span></span><span className="rounded-lg bg-teal-500/20 px-4 py-2 text-sm font-bold text-teal-200">OPEN EXPLORER ↗</span></Link>
  <nav className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">{([["catalog","Excel Package Catalogue"],["channels","Historical References"],["fees","Charges & Policies"],["features","Service Features"]] as const).map(([id,title])=><button onClick={()=>setPanel(id)} key={id} className={"min-w-0 rounded-xl border px-2 py-3 text-center text-xs font-bold leading-5 sm:px-4 sm:text-sm "+(panel===id?"border-violet-400 bg-violet-600/30":"border-slate-700 bg-[#111b32]")}>{title}</button>)}</nav>
  {panel==="catalog"&&<section className="mt-6 min-w-0 rounded-2xl border border-slate-700 bg-[#121c33] p-3 sm:p-5">
   <h2 className="text-xl font-bold">PEO Package-Wise Channel Matrix</h2>
   <p className="mt-2 text-sm text-slate-400">Stored Excel commercial snapshot · {PEO_EXCEL_SNAPSHOT.channels.length} channel rows · {PEO_EXCEL_SNAPSHOT.packages.length} package columns. Source data is not live or tariff-owner verified.</p>
   <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_200px]">
    <label className="text-xs text-slate-300">Find channel by name or number<input className="mt-2 w-full rounded-xl border border-slate-600 bg-[#091126] p-3 text-sm" placeholder="e.g. Sirasa / 313" value={query} onChange={e=>setQuery(e.target.value.slice(0,80))}/></label>
    <label className="text-xs text-slate-300">PEO package<select className="mt-2 w-full min-w-0 rounded-xl border border-slate-600 bg-[#091126] p-3 text-sm text-white" value={packageIndex} onChange={e=>setPackageIndex(Number(e.target.value))}>{PEO_EXCEL_SNAPSHOT.packages.map((p,i)=><option key={p.id} value={i}>{p.name}</option>)}</select></label>
    <label className="text-xs text-slate-300">Reference status<select className="mt-2 w-full rounded-xl border border-slate-600 bg-[#091126] p-3 text-sm text-white" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All cells</option><option value="included">Included ✔</option><option value="extra">Extra fee in source</option><option value="unknown">Not confirmed</option></select></label>
   </div>
   <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
    <span className="rounded-lg border border-violet-400/30 px-3 py-2">Rental: <strong className="text-violet-200">Rs. {PEO_EXCEL_SNAPSHOT.packages[packageIndex]?.rentalLkr?.toLocaleString("en-LK")||"Not stated"}</strong> / month (Excel reference; tax not verified)</span>
    <span>SD {PEO_EXCEL_SNAPSHOT.packages[packageIndex]?.sd} · HD {PEO_EXCEL_SNAPSHOT.packages[packageIndex]?.hd}</span>
    <span>{catalog.length} matching channels</span>
    <label className="flex w-full flex-col gap-2 sm:ml-auto sm:w-auto sm:flex-row sm:items-center">Compare with<select className="w-full max-w-full rounded-lg border border-slate-600 bg-[#091126] p-2 sm:w-auto" value={compareIndex===null?"":String(compareIndex)} onChange={e=>setCompareIndex(e.target.value===""?null:Number(e.target.value))}><option value="">None</option>{PEO_EXCEL_SNAPSHOT.packages.map((p,i)=><option key={p.id} value={i}>{p.name}</option>)}</select></label>
   </div>
   <div className="mt-5 hidden max-h-[620px] overflow-auto rounded-xl border border-slate-700 sm:block">
    <table className="w-full min-w-[700px] text-left text-xs"><thead className="sticky top-0 bg-[#28365a]"><tr><th className="p-3">CH</th><th className="p-3">Channel Name</th><th className="p-3">Reference Price</th><th className="p-3">{PEO_EXCEL_SNAPSHOT.packages[packageIndex]?.name}</th>{compareIndex!==null&&<th className="p-3">{PEO_EXCEL_SNAPSHOT.packages[compareIndex]?.name}</th>}<th className="p-3">TSTV</th></tr></thead><tbody>
    {catalog.map(c=><tr key={c.number+"-"+c.name} className="border-t border-slate-700/70"><td className="p-3 font-bold text-cyan-200">{c.number}</td><td className="p-3 font-semibold">{c.name}</td><td className="p-3">{c.referencePrice||"—"}</td><td className={"p-3 "+(c.availability[packageIndex]?.includes("✔")?"text-teal-300":"text-amber-200")}>{c.availability[packageIndex]?.includes("✔")?"Included ✔":c.availability[packageIndex]||"Not specified"}</td>{compareIndex!==null&&<td className="p-3">{c.availability[compareIndex]?.includes("✔")?"Included ✔":c.availability[compareIndex]||"Not specified"}</td>}<td className="p-3">{c.tstv||"—"}</td></tr>)}
    </tbody></table>
    {!catalog.length&&<p className="p-5 text-slate-400">No matching channels in this reference snapshot.</p>}
   </div>
   <div className="mt-5 space-y-3 sm:hidden" aria-label="Mobile PEO TV channel results">
    {catalog.map(c=><article key={c.number+"-"+c.name} className="min-w-0 rounded-xl border border-slate-700 bg-[#0c152b] p-3">
     <div className="flex min-w-0 items-start gap-3"><span className="shrink-0 rounded-lg bg-violet-500/20 px-3 py-2 text-sm font-black text-violet-200">{c.number}</span><div className="min-w-0 flex-1"><h3 className="break-words font-bold">{c.name}</h3><p className="mt-1 text-xs text-slate-400">Price: {c.referencePrice||"Not specified"}</p></div></div>
     <dl className="mt-3 space-y-2 border-t border-slate-700 pt-3 text-xs">
      <div className="flex flex-wrap justify-between gap-2"><dt className="max-w-[42%] break-words text-slate-400">{PEO_EXCEL_SNAPSHOT.packages[packageIndex]?.name}</dt><dd className="max-w-[55%] break-words text-right font-semibold text-teal-200">{c.availability[packageIndex]?.includes("✔")?"Included ✔":c.availability[packageIndex]||"Not specified"}</dd></div>
      {compareIndex!==null&&<div className="flex flex-wrap justify-between gap-2"><dt className="max-w-[42%] break-words text-slate-400">{PEO_EXCEL_SNAPSHOT.packages[compareIndex]?.name}</dt><dd className="max-w-[55%] break-words text-right">{c.availability[compareIndex]?.includes("✔")?"Included ✔":c.availability[compareIndex]||"Not specified"}</dd></div>}
      <div className="flex justify-between gap-2"><dt className="text-slate-400">TSTV</dt><dd>{c.tstv||"—"}</dd></div>
     </dl>
    </article>)}
    {!catalog.length&&<p className="rounded-xl border border-slate-700 p-4 text-sm text-slate-400">No matching channels found.</p>}
   </div>
   <p className="mt-4 text-xs text-amber-200">An empty, 0 or N/A source cell does not prove a channel is unavailable. Check the official current package entitlement list and commercial prices before customer advice.</p>
  </section>}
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
  <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap"><a href={POLICY.packageCatalogUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-center font-bold sm:w-auto">Check Official Package Catalogue <ExternalLink size={15}/></a><Link href="/knowledge-hub/ftth/peo-tv" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-3 text-center sm:w-auto">View KH PEO TV Page</Link></div>
  <footer className="mt-6 flex items-start gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500"><ShieldAlert size={17}/> Public synthetic demo only. Do not use internal customer data or issue unapproved tariff quotations based on these historical reference records.</footer>
 </div></main>;
}
