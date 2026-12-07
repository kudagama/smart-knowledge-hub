"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { KNOWLEDGE_HUB_SOPS } from "@/lib/knowledgeHubSops";
import { FIBRE_NEW_PACKAGES } from "@/data/fibreBroadbandCatalog";
import { TRIO_PACKAGES } from "@/data/trioPackages";
import { PEO_EXCEL_SNAPSHOT } from "@/data/peoExcelSnapshot";
import { ArrowLeft, BookOpen, Check, ChevronLeft, ChevronRight, Clipboard, Heart, Mic, Search, ShieldCheck, SlidersHorizontal, Workflow, X } from "lucide-react";

type Tab = "search" | "guide" | "packages" | "favorites";
const SOP_LIST = Object.values(KNOWLEDGE_HUB_SOPS);
const plans = [
  ...FIBRE_NEW_PACKAGES.map(p => ({
    id: "fibre-" + p.id, name:p.name, family:"Fibre",
    status:"REFERENCE ONLY", rental:p.baseRentalLkr,
    total:p.indicativeTotalLkr, description:p.dataOffering || p.type,
    details:[p.downloadMbps != null ? "Download: " + p.downloadMbps + " Mbps" : "Speed not specified",p.uploadMbps != null ? "Upload: " + p.uploadMbps + " Mbps" : "Upload not specified"],
    href:"/knowledge-hub/ftth/broadband"
  })),
  ...TRIO_PACKAGES.map(p => ({
    id:"trio-" + p.id,name:p.name,family:"Trio",
    status:p.isDiscontinued ? "DISCONTINUED" : "SOURCE REFERENCE",
    rental:p.pricing.basePriceWithoutTaxLkr, total:p.pricing.priceWithTaxLkr,
    description:p.tagline,
    details:[p.broadband.anytimeQuotaGb + " GB Anytime",p.peoTv.channelCount + " PEO TV Channels"],
    href:"/knowledge-hub/trio"
  }))
];
type Plan = (typeof plans)[number];

const aliases: Record<string,string> = {
  "wfi":"wifi","wiifi":"wifi","wify":"wifi","wifii":"wifi","intenet":"internet",
  "brwsing":"browsing","browzing":"browsing","fibr":"fibre","fiber":"fibre",
  "packge":"package","pakage":"package","pakages":"packages",
  "loos":"los","redlight":"red light","slo":"slow","triyo":"trio",
  "trioo":"trio","peo":"peo"
};
function normalize(text:string) {
 return text.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu," ").trim()
  .split(/\s+/).map(word=>aliases[word]||word).join(" ");
}
function distance(a:string,b:string) {
 if(Math.abs(a.length-b.length)>2)return 3;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=next;}
 return prev[b.length];
}
const vocabulary=["wifi","internet","browsing","slow","fibre","trio","package","packages","los","pon","ont","red","light","charges","speed","no","working","power","connection"];
function corrected(input:string){
 return normalize(input).split(" ").map(w=>w.length>2&&!vocabulary.includes(w)
   ?(vocabulary.find(word=>distance(w,word)===1)||w):w).join(" ");
}
function money(value:number|null|undefined){return value==null?"Not verified": "Rs. "+value.toLocaleString("en-LK",{maximumFractionDigits:2});}
function score(text:string,target:string){
 const words=corrected(text).split(" ").filter(Boolean);
 const hay=normalize(target).split(" ");
 if(!words.length||!words.every(w=>hay.some(h=>h===w||w.length>=4&&h.startsWith(w))))return 0;
 return words.reduce((sum,w)=>sum+(hay.includes(w)?3:0),0);
}

export default function AgentToolkitPage(){
 const [tab,setTab]=useState<Tab>("search");
 const [query,setQuery]=useState("");
 const [selectedSop,setSelectedSop]=useState(SOP_LIST[0].id);
 const [stepIndex,setStepIndex]=useState(0);
 const [checked,setChecked]=useState<number[]>([]);
 const [favorites,setFavorites]=useState<string[]>([]);
 const [selectedA,setSelectedA]=useState(plans[0]?.id||"");
 const [selectedB,setSelectedB]=useState(plans[1]?.id||"");
 const [searchTime,setSearchTime]=useState<number|null>(null);
 const [message,setMessage]=useState("");
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("pearl-toolkit-favorites-v1")||"[]");if(Array.isArray(saved))setFavorites(saved.filter(x=>typeof x==="string").slice(0,100));}catch{}},[]);
 const flip=(id:string)=>setFavorites(previous=>{
   const updated=previous.includes(id)?previous.filter(x=>x!==id):[...previous,id];
   try{localStorage.setItem("pearl-toolkit-favorites-v1",JSON.stringify(updated));}catch{}
   return updated;
 });
 const activeSop=SOP_LIST.find(s=>s.id===selectedSop)||SOP_LIST[0];
 const a:Plan=plans.find(p=>p.id===selectedA)||plans[0];
 const b:Plan=plans.find(p=>p.id===selectedB)||plans[1];
 const searchResults=useMemo(()=>{
  if(!query.trim())return [];
  const items=[
   ...SOP_LIST.map(s=>({id:"sop-"+s.id,title:s.title,kind:"SOP",desc:s.summary,content:[s.title,s.summary,s.key_decision,...s.steps.map(x=>x.title+" "+x.action)].join(" "),url:s.url})),
   ...plans.map(p=>({id:p.id,title:p.name,kind:p.family+" Package",desc:p.description,content:[p.name,p.family,p.description,...p.details].join(" "),url:p.href})),
   ...PEO_EXCEL_SNAPSHOT.packages.map((p,i)=>{
    const included=PEO_EXCEL_SNAPSHOT.channels.filter(c=>(c.availability[i]||"").includes("✔")).length;
    const extra=PEO_EXCEL_SNAPSHOT.channels.filter(c=>/Rs\.?|Bouquet/i.test(c.availability[i]||"")&&!(c.availability[i]||"").includes("✔")).length;
    return {id:"peo-package-"+p.id,title:p.name,kind:"PEO TV Package",
      desc:"KH rental reference: "+(p.rentalLkr==null?"Not stated":"Rs. "+p.rentalLkr.toLocaleString("en-LK"))+"/month · SD "+p.sd+" · HD "+p.hd+" · Included channel rows "+included+" · Extra-charge rows "+extra,
      content:[p.name,"PEO TV package details channels price rental included extra charges","SD "+p.sd,"HD "+p.hd].join(" "),
      url:"/knowledge-hub/agent-toolkit/peo-tv-guide?package="+p.id};
   })
  ];
  const q=corrected(query);
  return items.map(it=>{
   const exact=normalize(it.title)===q;
   const titleMatch=score(query,it.title);
   const rank=score(query,it.content)+(exact?10000:0)+(titleMatch?titleMatch*100:0);
   return {...it,rank};
  }).filter(it=>it.rank>0).sort((a,b)=>b.rank-a.rank).slice(0,15);
 },[query]);
 const runSearch=()=>{const start=performance.now();void start;setSearchTime(null);};
 const openSop=(id:string)=>{setSelectedSop(id);setStepIndex(0);setChecked([]);setTab("guide");};
 function ttDraft(){
  const done=activeSop.steps.filter(step=>checked.includes(step.step)).map(x=>"- "+x.title);
  return [
   "DRAFT ONLY — verify against the approved SOP before use.",
   "Issue: "+activeSop.title,
   "Suggested work group (verify): "+activeSop.target_group,
   "Checks marked complete by officer:",
   ...(done.length?done:["- None recorded"]),
   "",
   "Reference template (review and edit):",
   activeSop.tt_template,
   "Source: "+activeSop.url
  ].join("\n");
 }
 async function copyDraft(){
  try{await navigator.clipboard.writeText(ttDraft());setMessage("TT draft copied — review before submitting.");}catch{setMessage("Clipboard unavailable. Please use a secure browser context.");}
 }
 return <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#070c1d] text-slate-100">
  <div className="mx-auto w-full min-w-0 max-w-7xl px-3 py-5 sm:px-5 sm:py-8 lg:px-8">
   <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 pb-6">
    <div><Link href="/knowledge-hub" className="inline-flex items-center gap-2 text-sm text-cyan-300"><ArrowLeft size={16}/> Knowledge Hub</Link>
     <h1 className="mt-3 break-words text-2xl font-black tracking-tight min-[370px]:text-3xl sm:text-4xl">Smart PEARL <span className="text-violet-400">Agent Toolkit</span></h1>
     <p className="mt-2 max-w-2xl text-sm text-slate-400">Fast source-backed search · SOP decision flow · draft TT · Fibre/Trio comparison · local favorites</p>
    </div>
    <span className="max-w-full rounded-xl border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-[11px] leading-5 text-amber-200 sm:rounded-full sm:px-4">REFERENCE DEMO · NOT FOR LIVE CUSTOMER DATA</span>
   </header>
   <Link href="/knowledge-hub/agent-toolkit/workspace" className="mt-6 flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-400/40 bg-gradient-to-r from-[#123442] via-[#172953] to-[#241f4e] p-4 text-white shadow-sm transition hover:border-teal-300 sm:p-6">
    <span className="min-w-0"><span className="block text-xs font-black uppercase tracking-widest text-teal-200">NEW · Smart PEARL Agent Assist</span><strong className="mt-2 block break-words text-lg sm:text-2xl">Agent Assist Workspace</strong><span className="mt-2 block text-xs leading-5 text-slate-200 sm:text-sm">Source-backed knowledge search · Cited answers · TT drafts · Knowledge gaps · Session analytics</span></span>
    <span className="rounded-xl bg-teal-500/20 px-4 py-3 text-sm font-bold text-teal-100">OPEN WORKSPACE ↗</span>
   </Link>
   <nav className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" aria-label="Tool navigation">
    {([
     ["search","Smart Search",Search],["guide","Guided Resolution",Workflow],
     ["packages","Package Compare",SlidersHorizontal],["favorites","Favorites",Heart]
    ] as const).map(([key,title,Icon])=><button key={key} onClick={()=>setTab(key)} className={"flex min-w-0 items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center text-xs font-bold leading-5 sm:px-4 sm:text-sm "+(tab===key?"border-violet-400 bg-violet-500/20 text-white":"border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500")}><Icon size={17}/>{title}</button>)}
   </nav>
   <div className="mt-6 grid gap-3 sm:grid-cols-2">
    <Link href="/knowledge-hub/agent-toolkit/bill-calculator" className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/50 bg-gradient-to-r from-[#252052] to-[#182e53] p-5 text-white hover:border-violet-200">
     <span><strong className="block text-lg">🧮 Smart Bill Calculator</strong><span className="mt-1 block text-xs text-slate-300">Fibre · Trio · FTTH Voice · sourced tax estimates</span></span><span className="text-violet-200">OPEN ↗</span>
    </Link>
    <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide" className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-500/40 bg-gradient-to-r from-[#102b42] to-[#1b234b] p-5 text-white hover:border-cyan-300">
     <span><strong className="block text-lg">📺 PEO TV Guide</strong><span className="mt-1 block text-xs text-slate-300">Source-listed channels · HD pack · connection reference</span></span><span className="text-cyan-200">OPEN ↗</span>
    </Link>
   </div>
   {tab==="search"&&<section className="mt-6 grid min-w-0 gap-4 lg:mt-7 lg:grid-cols-[minmax(0,1fr)_320px]">
    <div className="min-w-0 rounded-2xl border border-slate-700 bg-[#111b32] p-4 sm:p-5">
     <h2 className="text-xl font-bold">Find a Verified Source</h2><p className="mt-1 text-sm text-slate-400">Try: wifi not woking · los red light · browsing slow · trio shine · fibre packages</p>
     <form onSubmit={e=>{e.preventDefault();runSearch();}} className="mt-5 flex gap-3">
      <label htmlFor="toolkit-query" className="sr-only">Question or search terms</label>
      <input id="toolkit-query" value={query} onChange={e=>{setQuery(e.target.value.slice(0,200));setSearchTime(null)}} placeholder="Search packages or troubleshooting guidance…" className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-violet-400"/>
      {query&&<button aria-label="Clear search" type="button" onClick={()=>setQuery("")} className="rounded-xl border border-slate-600 px-3"><X size={18}/></button>}
     </form>
     {!!query.trim()&&<><p className="mt-3 text-xs text-slate-400">Normalized query: <span className="text-cyan-300">{corrected(query)}</span> · {searchResults.length} matching records</p>
      <div className="mt-4 space-y-3">
      {searchResults.map(it=><article key={it.id} className="rounded-xl border border-slate-700 bg-slate-950/50 p-4">
       <div className="flex items-center justify-between gap-2"><span className="text-xs uppercase tracking-widest text-violet-300">{it.kind}</span>
        <button type="button" onClick={()=>flip(it.id)} aria-label={favorites.includes(it.id)?"Remove favorite":"Save favorite"} className={favorites.includes(it.id)?"text-rose-400":"text-slate-400"}><Heart size={18} fill={favorites.includes(it.id)?"currentColor":"none"}/></button></div>
       <h3 className="mt-1 font-bold">{it.title}</h3><p className="mt-2 text-sm text-slate-400">{it.desc}</p>
       <div className="mt-3 flex flex-wrap gap-3 text-sm"><Link href={it.url} className="text-cyan-300 underline">Open Knowledge Source</Link>
        {it.kind==="SOP"&&<button className="font-medium text-violet-300 underline" onClick={()=>openSop(it.id.slice(4))}>Guided steps</button>}
        {it.kind.includes("Package")&&it.kind!=="PEO TV Package"&&<button className="font-medium text-violet-300 underline" onClick={()=>{setSelectedA(it.id);setTab("packages")}}>Compare packages</button>}
       </div>
      </article>)}
      {!searchResults.length&&<p className="rounded-xl border border-amber-500/30 p-4 text-amber-200">No verified match found in this demo. Try different search terms or report a knowledge gap. Do not improvise a tariff or routing answer.</p>}
      </div></>}
     {!query&&<p className="mt-8 rounded-xl border border-slate-700 p-5 text-slate-400">Search over {SOP_LIST.length} existing SOP references and {plans.length} Fibre/Trio package records. No customer data is needed.</p>}
    </div>
    <aside className="h-fit rounded-2xl border border-slate-700 bg-[#111b32] p-5"><ShieldCheck className="text-cyan-300"/><h3 className="mt-3 font-bold">Source First</h3>
     <p className="mt-2 text-sm text-slate-400">Similarity search is local to this page and deterministic. Prices are reference data — verify current availability, effective dates, taxes and routing before advising a customer.</p>
     <p className="mt-4 text-xs text-amber-300">Search counts are not measured response-time benchmarks.</p></aside>
   </section>}
   {tab==="guide"&&<section className="mt-6 grid min-w-0 gap-4 lg:mt-7 lg:grid-cols-[330px_minmax(0,1fr)]">
    <aside className="rounded-2xl border border-slate-700 bg-[#111b32] p-4">
     <h2 className="mb-4 font-bold">Fault Scenario</h2>
     {SOP_LIST.map(s=><button key={s.id} onClick={()=>openSop(s.id)} className={"mb-2 w-full rounded-xl border p-3 text-left text-sm "+(s.id===selectedSop?"border-violet-400 bg-violet-500/20":"border-slate-700 bg-slate-950/40")}>{s.title}</button>)}
    </aside>
    <div className="rounded-2xl border border-slate-700 bg-[#111b32] p-5">
     <div className="flex flex-wrap justify-between gap-3"><div><span className="text-xs text-cyan-300">EXISTING KNOWLEDGE HUB SOP</span><h2 className="mt-2 text-2xl font-bold">{activeSop.title}</h2><p className="mt-2 text-sm text-slate-400">{activeSop.summary}</p></div>
      <Link href={activeSop.url} className="h-fit rounded-xl border border-cyan-500/50 px-3 py-2 text-sm text-cyan-300">View original source</Link></div>
     <p className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100">{activeSop.key_decision}</p>
     <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm"><span>Step {stepIndex+1} of {activeSop.steps.length}</span><span className="text-slate-400">Suggested routing: {activeSop.target_group}</span></div>
     <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-violet-500" style={{width:((stepIndex+1)/activeSop.steps.length)*100+"%"}}/></div>
     <article className="mt-4 rounded-xl border border-slate-600 bg-slate-950/50 p-5">
      <h3 className="text-xl font-bold">{activeSop.steps[stepIndex].title}</h3>
      <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-200">{activeSop.steps[stepIndex].action}</p>
      {!!activeSop.steps[stepIndex].details?.length&&<ul className="mt-3 list-inside list-disc text-sm text-slate-400">{activeSop.steps[stepIndex].details?.map((d,i)=><li key={i}>{d}</li>)}</ul>}
      <label className="mt-5 flex items-center gap-3 text-sm text-teal-300"><input type="checkbox" checked={checked.includes(activeSop.steps[stepIndex].step)} onChange={e=>setChecked(curr=>e.target.checked?[...curr,activeSop.steps[stepIndex].step]:curr.filter(x=>x!==activeSop.steps[stepIndex].step))} className="h-5 w-5 accent-teal-500"/> I completed / checked this step</label>
     </article>
     <div className="mt-4 flex flex-wrap justify-between gap-3"><button onClick={()=>setStepIndex(v=>Math.max(0,v-1))} disabled={stepIndex===0} className="flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-2 text-sm disabled:opacity-30"><ChevronLeft size={17}/> Back</button><button onClick={()=>setStepIndex(v=>Math.min(activeSop.steps.length-1,v+1))} disabled={stepIndex===activeSop.steps.length-1} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold disabled:opacity-30">Next <ChevronRight size={17}/></button></div>
     <div className="mt-6 rounded-xl border border-slate-700 p-4"><h3 className="font-bold">Trouble Ticket Draft</h3><p className="mt-1 text-xs text-amber-300">Copyable reference template only. No ticket is created or submitted. Verify routing and content first.</p>
      <textarea readOnly value={ttDraft()} rows={9} className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-slate-200"/>
      <button onClick={copyDraft} className="mt-2 flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-bold"><Clipboard size={16}/> Copy draft</button>{message&&<p role="status" className="mt-2 text-sm text-teal-300">{message}</p>}
     </div>
    </div>
   </section>}
   {tab==="packages"&&<section className="mt-7 rounded-2xl border border-slate-700 bg-[#111b32] p-5">
    <h2 className="text-2xl font-bold">Fibre & Trio Package Comparison</h2><p className="mt-2 text-sm text-amber-200">Reference-only catalogue. Do not present indicative values as current approved selling prices. Cross-family fee/change rules are not calculated.</p>
    <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2">
     {([["Package A",selectedA,setSelectedA],["Package B",selectedB,setSelectedB]] as const).map(([label,value,setValue])=><label key={label} className="text-sm font-bold">{label}<select value={value} onChange={e=>setValue(e.target.value)} className="mt-2 w-full min-w-0 rounded-xl border border-slate-600 bg-slate-950 p-3 text-sm">{plans.map(p=><option key={p.id} value={p.id}>{p.family} · {p.name}</option>)}</select></label>)}
    </div>
    <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">{[a,b].map((p,i)=><article key={i} className="rounded-xl border border-violet-500/35 bg-slate-950/50 p-5">
     <div className="flex justify-between gap-2"><span className="text-xs uppercase text-violet-300">{p.family}</span><span className="text-xs text-amber-300">{p.status}</span></div>
     <h3 className="mt-3 text-2xl font-extrabold">{p.name}</h3><p className="mt-2 text-sm text-slate-400">{p.description}</p>
     <dl className="mt-4 space-y-3">{[["Base rental",money(p.rental)],["Indicative total / source tax total",money(p.total)],...p.details.map((d,i):[string,string]=>["Feature "+(i+1),d])].map(([k,v],j)=><div key={j} className="flex justify-between gap-3 border-b border-slate-800 pb-2 text-sm"><dt className="text-slate-400">{k}</dt><dd className="max-w-[60%] text-right font-bold">{v}</dd></div>)}</dl>
     <div className="mt-4 flex gap-4 text-sm"><Link href={p.href} className="text-cyan-300 underline">View source</Link><button className="text-violet-300 underline" onClick={()=>flip(p.id)}>{favorites.includes(p.id)?"Remove favorite":"Save favorite"}</button></div>
    </article>)}</div>
   </section>}
   {tab==="favorites"&&<section className="mt-7 rounded-2xl border border-slate-700 bg-[#111b32] p-5"><h2 className="text-xl font-bold">Your Local Favorites</h2><p className="mt-2 text-sm text-slate-400">Saved only in this browser. Not synced to a PEARL login or server.</p>
    {!favorites.length?<p className="mt-6 text-slate-500">No favorites yet. Save a search result or package.</p>:<div className="mt-4 space-y-2">{favorites.map(id=>{const s=SOP_LIST.find(x=>"sop-"+x.id===id);const p=plans.find(x=>x.id===id);return <div key={id} className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700 p-3"><span className="text-sm font-semibold">{s?.title||p?.name||"Unavailable source"}</span><div className="flex gap-3"><button onClick={()=>s?openSop(s.id):p?(setSelectedA(p.id),setTab("packages")):undefined} className="text-sm text-cyan-300">Open</button><button aria-label="Remove favorite" onClick={()=>flip(id)} className="text-rose-300"><X size={17}/></button></div></div>})}</div>}
   </section>}
   <footer className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">Demo only · No live PEARL session, 3CX call capture, authenticated officer publishing, or automatic TT submission. Never enter real customer identifiers or confidential information into this public demo.</footer>
  </div>
 </main>;
}
