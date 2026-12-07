"use client";

import { ChangeEvent, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileUp, Search, ShieldAlert, Table2, Trash2 } from "lucide-react";

type Pack = { key: number; name: string; sd: string; hd: string };
type Channel = { number: string; name: string; sourcePrice: string; bouquet: string; values: string[]; tstv: string; remarks: string };
type Matrix = { packs: Pack[]; channels: Channel[] };
const MAX_CHARS=1_500_000;

function parseTsv(text:string):string[][] {
 const rows:string[][]=[];let row:string[]=[],cell="",quoted=false;
 const source=text.replace(/^\uFEFF/,"");
 for(let i=0;i<source.length;i++){
  const c=source[i];
  if(c==='"'){
   if(quoted&&source[i+1]==='"'){cell+='"';i++;}
   else quoted=!quoted;
  }else if(c==="\t"&&!quoted){row.push(cell.trim());cell="";}
  else if((c==="\n"||c==="\r")&&!quoted){
   if(c==="\r"&&source[i+1]==="\n")i++;
   row.push(cell.trim());if(row.some(x=>x!==""))rows.push(row);
   row=[];cell="";
  }else cell+=c;
 }
 row.push(cell.trim());if(row.some(x=>x!==""))rows.push(row);
 return rows;
}
function parseMatrix(source:string):Matrix {
 if(source.length>MAX_CHARS)throw Error("File exceeds the 1.5 MB browser import limit.");
 const rows=parseTsv(source);
 const header=rows.find(r=>/Channel Number/i.test(r[0]||"")&&/Channel_Name|Channel Name/i.test(r[1]||""));
 if(!header)throw Error("Cannot find expected Channel Number / Channel_Name header. Copy cells directly from the PEO TV matrix in Excel (including the header).");
 const packs:Pack[]=Array.from({length:12},(_,i)=>({key:i+6,name:(header[i+6]||"").replace(/\s+/g," ").trim(),sd:"",hd:""}));
 if(packs.filter(p=>p.name).length<8)throw Error("Could not read package headings in columns G through R.");
 const sd=rows.find(r=>(r[1]||"").trim().toUpperCase()==="SD");
 const hd=rows.find(r=>(r[1]||"").trim().toUpperCase()==="HD");
 for(const p of packs){p.sd=sd?.[p.key]||"Not stated";p.hd=hd?.[p.key]||"Not stated";}
 const channels:Channel[]=[];
 const seen=new Set<string>();
 for(const r of rows){
  const n=(r[0]||"").trim(), name=(r[1]||"").trim();
  if(!/^\d{1,4}$/.test(n)||!name||/^(SD|HD)$/i.test(name))continue;
  const k=n+"|"+name;if(seen.has(k))continue;seen.add(k);
  channels.push({number:n,name,sourcePrice:(r[2]||"").trim(),
   bouquet:[r[3],r[4],r[5]].filter(Boolean).join(" · "),
   values:packs.map(p=>r[p.key]||""),
   tstv:(r[18]||"").trim(),remarks:(r.slice(19).join(" ")||"").trim()});
 }
 if(!channels.length)throw Error("No channel rows could be read.");
 return {packs,channels};
}
function valueKind(v:string):"included"|"extra"|"unknown" {
 if(v.includes("✔"))return "included";
 if(/Rs\.?|Bouquet/i.test(v))return "extra";
 return "unknown";
}
function sourceLabel(v:string){
 if(v.includes("✔"))return "Included ✔";
 return v.trim()||"Not specified";
}
export default function LocalChannelMatrix(){
 const [matrix,setMatrix]=useState<Matrix|null>(null);
 const [paste,setPaste]=useState("");
 const [error,setError]=useState("");
 const [query,setQuery]=useState("");
 const [packIdx,setPackIdx]=useState(5);
 const [kind,setKind]=useState("all");
 const [compare,setCompare]=useState(false);
 const [secondPack,setSecondPack]=useState(0);
 const shown=useMemo(()=>{
  if(!matrix)return [];
  const q=query.toLowerCase().trim();
  return matrix.channels.filter(c=>{
   const val=c.values[packIdx]||"";
   const match=!q||[c.number,c.name,c.remarks,c.bouquet].some(x=>x.toLowerCase().includes(q));
   return match&&(kind==="all"||valueKind(val)===kind);
  });
 },[matrix,query,packIdx,kind]);
 const load=(s:string)=>{try{const parsed=parseMatrix(s);setMatrix(parsed);setError("");setQuery("");setKind("all");setPackIdx(5);}catch(e){setError(e instanceof Error?e.message:"Invalid file");}};
 async function importFile(e:ChangeEvent<HTMLInputElement>){
  const f=e.target.files?.[0];if(!f)return;
  if(f.size>MAX_CHARS){setError("File exceeds 1.5 MB limit.");return;}
  try{load(await f.text());}catch{setError("Cannot open file.");}
  e.target.value="";
 }
 return <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#080d20] text-slate-100">
  <div className="mx-auto w-full min-w-0 max-w-7xl px-3 py-5 sm:px-5 sm:py-8">
   <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide" className="inline-flex items-center gap-2 text-sm text-violet-300"><ArrowLeft size={16}/> PEO TV Guide</Link>
   <header className="mt-6 flex flex-wrap items-start justify-between gap-4">
    <div><p className="text-xs font-black uppercase tracking-[.23em] text-teal-300">Smart PEARL · Browser-only Matrix Explorer</p><h1 className="mt-2 break-words text-2xl font-extrabold min-[370px]:text-3xl sm:text-4xl">PEO TV Package & Channel Explorer</h1>
    <p className="mt-3 max-w-3xl text-sm text-slate-400">Compare the uploaded channel matrix by package, price cell, TSTV and remarks. Nothing is transferred to an API or saved in this app.</p></div>
    <span className="rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-xs font-bold text-teal-200">LOCAL FILE · MEMORY ONLY</span>
   </header>
   <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100"><ShieldAlert className="mr-2 inline" size={18}/> Potentially internal reference data. Only load documents that you are permitted to view on this device. A public website does not authorize publication or use with real customer records. Channel availability, fees, remarks and source dates may be outdated.</div>
   {!matrix?<section className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
    <div className="min-w-0 rounded-2xl border border-violet-400/30 bg-[#141d36] p-4 sm:p-6"><FileUp size={32} className="text-violet-300"/><h2 className="mt-3 text-xl font-bold">Import Tab-delimited Matrix</h2>
     <p className="mt-2 text-sm text-slate-400">In Excel: save the relevant sheet as <strong>Text (Tab delimited) (.txt)</strong>, or export TSV. Then choose the file here. No upload request is made.</p>
     <label className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-bold sm:w-auto"><FileUp size={18}/> Choose .tsv / .txt file<input className="sr-only" type="file" accept=".txt,.tsv,text/plain,text/tab-separated-values" onChange={importFile}/></label>
    </div>
    <div className="min-w-0 rounded-2xl border border-slate-700 bg-[#141d36] p-4 sm:p-6"><Table2 size={32} className="text-cyan-300"/><h2 className="mt-3 text-xl font-bold">Or Paste Cells From Excel</h2>
     <p className="mt-2 text-sm text-slate-400">Select the matrix range including the top header row, copy, and paste it into the box.</p>
     <textarea aria-label="Paste Excel cells" value={paste} onChange={e=>setPaste(e.target.value.slice(0,MAX_CHARS))} rows={4} placeholder="Channel Number [tab] Channel_Name [tab] Price ..." className="mt-3 w-full resize-y rounded-xl border border-slate-600 bg-[#091126] p-3 font-mono text-xs"/>
     <button type="button" onClick={()=>load(paste)} className="mt-2 w-full rounded-xl bg-cyan-700 px-5 py-3 text-sm font-bold sm:w-auto">Load Pasted Matrix</button>
    </div></section>:<section className="mt-6">
     <div className="grid min-w-0 gap-3 rounded-2xl border border-slate-700 bg-[#141d36] p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[minmax(0,1fr)_250px_220px]">
      <label className="text-xs text-slate-400">Search Channels / Remarks<div className="relative mt-2"><Search size={17} className="absolute left-4 top-3 text-slate-500"/><input className="w-full min-w-0 rounded-xl border border-slate-600 bg-[#091126] py-3 pl-11 pr-4 text-sm" value={query} onChange={e=>setQuery(e.target.value.slice(0,150))} placeholder="e.g. Sirasa, 313, Sports"/></div></label>
      <label className="text-xs text-slate-400">Package<select className="mt-2 w-full min-w-0 rounded-xl border border-slate-600 bg-[#091126] p-3 text-sm text-white" value={packIdx} onChange={e=>setPackIdx(Number(e.target.value))}>{matrix.packs.map((p,i)=><option key={p.key} value={i}>{p.name}</option>)}</select></label>
      <label className="text-xs text-slate-400">Availability In Source<select className="mt-2 w-full rounded-xl border border-slate-600 bg-[#091126] p-3 text-sm text-white" value={kind} onChange={e=>setKind(e.target.value)}><option value="all">All cells</option><option value="included">Included ✔</option><option value="extra">Extra charge</option><option value="unknown">Not confirmed</option></select></label>
     </div>
     <div className="mt-4 flex flex-wrap items-center gap-3">
      <span className="rounded-lg border border-slate-700 px-3 py-2 text-sm"><strong>{matrix.channels.length}</strong> source rows</span>
      <span className="rounded-lg border border-slate-700 px-3 py-2 text-sm"><strong>{shown.length}</strong> matching</span>
      <span className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300">SD {matrix.packs[packIdx]?.sd} · HD {matrix.packs[packIdx]?.hd} (source header)</span>
      <label className="flex w-full flex-wrap items-center gap-2 text-sm sm:ml-auto sm:w-auto"><input type="checkbox" className="accent-violet-500" checked={compare} onChange={e=>setCompare(e.target.checked)}/> Compare second package</label>
      {compare&&<select aria-label="Second package" className="w-full max-w-full rounded-lg border border-slate-600 bg-[#091126] p-2 text-sm sm:w-auto" value={secondPack} onChange={e=>setSecondPack(Number(e.target.value))}>{matrix.packs.map((p,i)=><option key={p.key} value={i}>{p.name}</option>)}</select>}
      <button type="button" onClick={()=>{setMatrix(null);setPaste("");setQuery("");}} className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-400/40 px-3 py-3 text-sm text-red-200 sm:w-auto"><Trash2 size={15}/> Clear Imported Data</button>
     </div>
     <div className="mt-5 hidden overflow-x-auto rounded-2xl border border-slate-700 bg-[#101a30] sm:block">
      <table className="w-full min-w-[980px] text-left text-xs"><thead className="bg-[#263353] text-slate-200"><tr>{["CH","Channel","Source Price","Selected Package",...(compare?["Second Package"]:[]),"TSTV","Bouquet / Remarks"].map(h=><th className="p-4" key={h}>{h}</th>)}</tr></thead>
       <tbody>{shown.map((c,i)=><tr className="border-t border-slate-700/80 align-top hover:bg-slate-800/30" key={c.number+"-"+c.name+"-"+i}>
        <td className="p-4 font-bold text-cyan-300">{c.number}</td><td className="p-4 font-bold text-white">{c.name}</td><td className="p-4">{c.sourcePrice||"—"}</td>
        <td className="p-4"><span className={"rounded-full px-3 py-1 font-semibold "+(valueKind(c.values[packIdx]||"")==="included"?"bg-teal-500/20 text-teal-200":valueKind(c.values[packIdx]||"")==="extra"?"bg-amber-500/20 text-amber-200":"bg-slate-700 text-slate-300")}>{sourceLabel(c.values[packIdx]||"")}</span></td>
        {compare&&<td className="p-4">{sourceLabel(c.values[secondPack]||"")}</td>}
        <td className="p-4">{c.tstv||"Not specified"}</td><td className="max-w-md whitespace-pre-wrap p-4 leading-5 text-slate-300">{[c.bouquet,c.remarks].filter(Boolean).join(" · ")||"—"}</td>
       </tr>)}</tbody></table>
      {!shown.length&&<p className="p-7 text-center text-slate-400">No matching records in your imported reference.</p>}
     </div>
     <div className="mt-5 space-y-3 sm:hidden" aria-label="Mobile channel matrix results">
      {shown.map((c,i)=><article key={c.number+"-"+c.name+"-"+i} className="min-w-0 rounded-xl border border-slate-700 bg-[#101a30] p-3 text-sm">
       <div className="flex min-w-0 items-start gap-3"><span className="shrink-0 rounded-lg bg-violet-500/20 px-3 py-2 font-black text-cyan-200">{c.number}</span><div className="min-w-0 flex-1"><h3 className="break-words font-bold text-white">{c.name}</h3><p className="mt-1 text-xs text-slate-400">Source price: {c.sourcePrice||"—"}</p></div></div>
       <div className="mt-3 space-y-2 border-t border-slate-700 pt-3 text-xs">
        <div className="flex justify-between gap-3"><span className="max-w-[43%] break-words text-slate-400">{matrix.packs[packIdx]?.name}</span><span className="max-w-[55%] break-words text-right font-semibold text-teal-300">{sourceLabel(c.values[packIdx]||"")}</span></div>
        {compare&&<div className="flex justify-between gap-3"><span className="max-w-[43%] break-words text-slate-400">{matrix.packs[secondPack]?.name}</span><span className="max-w-[55%] break-words text-right">{sourceLabel(c.values[secondPack]||"")}</span></div>}
        <div className="flex justify-between gap-2"><span className="text-slate-400">TSTV</span><span>{c.tstv||"Not specified"}</span></div>
        {[c.bouquet,c.remarks].some(Boolean)&&<p className="break-words leading-5 text-slate-400">{[c.bouquet,c.remarks].filter(Boolean).join(" · ")}</p>}
       </div>
      </article>)}
      {!shown.length&&<p className="rounded-lg border border-slate-700 p-4 text-slate-400">No matching channels.</p>}
     </div>
    </section>}
   {error&&<p role="alert" className="mt-5 rounded-xl border border-rose-500/50 bg-rose-500/10 p-4 text-rose-200">{error}</p>}
   <footer className="mt-8 border-t border-slate-700 pt-5 text-xs text-slate-500">This page has no data-loading APIs, cloud storage, or analytics calls of its own. Browser extensions and website infrastructure are outside this feature's control; use an approved internal environment for restricted documents. Importing does not verify prices or entitlements.</footer>
  </div>
 </main>;
}
