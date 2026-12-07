"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Bot, ClipboardCheck, Copy, Download, MessageSquare, Search, ShieldAlert, Sparkles, ThumbsDown, Workflow } from "lucide-react";

type PackageDetails={rentalLkr:number|null;sd:string;hd:string;includedCount:number;extraChargeCount:number;unconfirmedCount:number;includedChannels:{number:number;name:string}[];extraChargeChannels:{number:number;name:string;referencePrice:string;packageCell:string}[]};
type Hit={id:string;title:string;category:string;description:string;details:string[];url:string;sourceStatus:string;packageDetails?:PackageDetails};
type Reply={question:string;results:Hit[];status:string;message:string};
type AiReply={question:string;status:string;answer:string;message:string;sources:{number:number;title:string;url:string;sourceStatus:string}[]};
type Gap={id:string;topic:string;problem:string;source:string;createdAt:string;status:"DRAFT_UNSUBMITTED"};
type Metric={asked:number;matched:number;unmatched:number;totalMs:number};
const gapKey="pearl-agent-assist-gaps-v1";
const statKey="pearl-agent-assist-session-metrics-v1";
const examples=["PEO Gold package details","PEO Silver Plus channels","PEO Family price","Trio Shine monthly price","Fibre LOS red light"];
const empty:Metric={asked:0,matched:0,unmatched:0,totalMs:0};
function textOnly(x:string){return x.slice(0,450).replace(/[<>]/g,"");}
export default function AssistWorkspace(){
 const [input,setInput]=useState("");
 const [thread,setThread]=useState<Reply[]>([]);
 const [pending,setPending]=useState(false);
 const [aiPending,setAiPending]=useState(false);
 const [aiReply,setAiReply]=useState<AiReply|null>(null);
 const [issue,setIssue]=useState("");
 const [gaps,setGaps]=useState<Gap[]>([]);
 const [metrics,setMetrics]=useState<Metric>(empty);
 const [showGap,setShowGap]=useState(false);
 const [gapTopic,setGapTopic]=useState("");
 const [gapProblem,setGapProblem]=useState("Missing answer");
 const [notice,setNotice]=useState("");
 const [locale,setLocale]=useState<"en"|"si"|"ta">("en");
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(gapKey)||"[]");if(Array.isArray(saved))setGaps(saved.filter(x=>x&&x.status==="DRAFT_UNSUBMITTED").slice(0,100));}catch{}
 try{const stats=JSON.parse(sessionStorage.getItem(statKey)||"null");if(stats&&typeof stats.asked==="number")setMetrics(stats);}catch{}},[]);
 const record=(ms:number,found:boolean)=>setMetrics(m=>{const n={asked:m.asked+1,matched:m.matched+(found?1:0),unmatched:m.unmatched+(found?0:1),totalMs:m.totalMs+ms};try{sessionStorage.setItem(statKey,JSON.stringify(n));}catch{}return n;});
 async function ask(query:string){
  const q=textOnly(query.trim());if(q.length<2||pending)return;
  setInput("");setPending(true);setIssue("");
  const before=performance.now();
  try{
   const res=await fetch("/api/knowledge-hub/agent-assist/search?q="+encodeURIComponent(q)+"&limit=6",{cache:"no-store"});
   if(!res.ok)throw Error("Knowledge endpoint unavailable");
   const body=await res.json();
   const results:Array<Hit>=Array.isArray(body.results)?body.results:[];
   setThread(p=>[...p,{question:q,results,status:body.status||"no_match",message:body.message||""}].slice(-12));
   record(Math.round(performance.now()-before),results.length>0);
  }catch(e){setIssue(e instanceof Error?e.message:"Search error");}
  finally{setPending(false);}
 }
 async function askAI(query:string){
  const question=textOnly(query.trim());if(question.length<3||aiPending)return;
  setAiPending(true);setAiReply(null);
  try{
   const response=await fetch("/api/knowledge-hub/agent-assist/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,language:locale}),cache:"no-store"});
   const result=await response.json();
   setAiReply({question,status:String(result.status||"unavailable"),answer:String(result.answer||""),message:String(result.message||""),sources:Array.isArray(result.sources)?result.sources:[]});
  }catch{setAiReply({question,status:"unavailable",answer:"",message:"AI endpoint unavailable. Use KH source search.",sources:[]})}
  finally{setAiPending(false)}
 }
 function report(question:string){
  setGapTopic(question);setGapProblem("Missing answer");setShowGap(true);setNotice("");
 }
 function saveGap(){
  const topic=textOnly(gapTopic.trim());if(topic.length<3){setNotice("Please enter a topic (at least 3 characters).");return;}
  const item:Gap={id:"local-"+Date.now(),topic,problem:gapProblem,source:"Smart PEARL Agent Assist",createdAt:new Date().toISOString(),status:"DRAFT_UNSUBMITTED"};
  setGaps(p=>{const n=[item,...p].slice(0,100);try{localStorage.setItem(gapKey,JSON.stringify(n));}catch{}return n;});
  setShowGap(false);setGapTopic("");setNotice("Draft saved only on this device. It has NOT been sent to reviewers.");
 }
 function downloadGaps(){
  if(!gaps.length)return;
  const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),note:"Local-only, unsubmitted knowledge-gap drafts",drafts:gaps},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="smart-pearl-knowledge-gap-drafts.json";a.click();URL.revokeObjectURL(url);
 }
 async function copyDraft(h:Hit){
  const draft=["DRAFT TT / OFFICER NOTE — FOR REVIEW ONLY", "Issue: "+h.title,"Reference: "+h.url,
   "Source status: "+h.sourceStatus,"Suggested reference information:",h.description,...h.details.map(d=>"- "+d),
   "Checks completed by officer: [fill manually]","Customer identifiers: [enter ONLY in approved secure TT system]","Routing team: [verify approved SOP]"].join("\n");
  try{await navigator.clipboard.writeText(draft);setNotice("Reference TT draft copied; review before use.");}
  catch{setNotice("Clipboard access unavailable. Use the existing Guided Resolution TT template.");}
 }
 const words={
  en:{title:"Agent Assist Workspace",prompt:"Ask about faults, packages, charges or channels",ask:"Search KH",gaps:"Knowledge Gap Drafts"},
  si:{title:"Agent Assist Workspace",prompt:"Fault, package, ගාස්තු හෝ channels ගැන අහන්න",ask:"KH සොයන්න",gaps:"Knowledge Gap Drafts"},
  ta:{title:"Agent Assist Workspace",prompt:"கோளாறு, பேக்கேஜ், கட்டணம் அல்லது சேனல் பற்றி கேளுங்கள்",ask:"KH தேடல்",gaps:"Knowledge Gap Drafts"}
 }[locale];
 return <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#080d20] text-white">
 <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-8 lg:px-8">
  <Link href="/knowledge-hub/agent-toolkit" className="inline-flex items-center gap-2 text-sm text-cyan-300"><ArrowLeft size={16}/> Agent Toolkit</Link>
  <header className="mt-6 flex flex-wrap items-start justify-between gap-3">
   <div className="min-w-0"><p className="text-xs font-black uppercase tracking-[.2em] text-violet-300">Smart PEARL · Source-backed Copilot Prototype</p><h1 className="mt-2 break-words text-2xl font-black sm:text-4xl">{words.title}</h1>
    <p className="mt-3 max-w-3xl text-sm text-slate-400">One workspace for KH retrieval, citations, draft trouble-ticket notes, quality feedback, and real browser-session measurements.</p></div>
   <label className="text-xs text-slate-400">Interface language
    <select aria-label="Interface language" value={locale} onChange={e=>setLocale(e.target.value as "en"|"si"|"ta")} className="mt-1 block rounded-xl border border-slate-600 bg-[#111d36] p-3 text-sm text-white">
     <option value="en">English</option><option value="si">සිංහල (UI)</option><option value="ta">தமிழ் (UI)</option>
    </select>
   </label>
  </header>
  <p className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-5 text-amber-100"><ShieldAlert size={17} className="mr-2 inline"/> DEMO: KH source search works without an AI key. A protected generative RAG route is available only when the server owner explicitly configures and enables it. Some KH records are historical or unverified. Never enter customer data, account numbers or call transcripts.</p>
  <div className="mt-6 grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(270px,1fr)]">
   <div className="min-w-0 space-y-5">
    <section className="min-w-0 rounded-2xl border border-violet-500/40 bg-[#131d39] p-4 sm:p-6">
     <h2 className="flex items-center gap-2 font-bold"><Bot size={21} className="text-violet-300"/> Ask Knowledge Hub</h2>
     <form onSubmit={e=>{e.preventDefault();void ask(input)}} className="mt-4 flex min-w-0 flex-col gap-2 sm:flex-row">
      <input aria-label="Ask Knowledge Hub" value={input} onChange={e=>setInput(e.target.value.slice(0,180))} placeholder={words.prompt} className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-[#080f25] px-4 py-3 text-sm outline-none focus:border-violet-400"/>
      <button type="submit" disabled={pending||input.trim().length<2} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold disabled:opacity-40"><Search size={17}/>{pending?"Searching…":words.ask}</button>
      <button type="button" disabled={aiPending||input.trim().length<3} onClick={()=>void askAI(input)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-teal-400/50 bg-teal-800/70 px-4 py-3 text-sm font-bold disabled:opacity-40"><Sparkles size={17}/>{aiPending?"Asking AI…":"Ask AI (opt-in)"}</button>
     </form>
     <div className="mt-3 flex flex-wrap gap-2">{examples.map(q=><button type="button" disabled={pending} key={q} onClick={()=>void ask(q)} className="rounded-full border border-violet-400/30 px-3 py-2 text-xs text-violet-200 hover:bg-violet-500/20 disabled:opacity-50">{q}</button>)}</div>
     {issue&&<p role="alert" className="mt-3 rounded-lg border border-red-500/40 p-3 text-sm text-red-200">{issue}</p>}
     {aiReply&&<section aria-live="polite" className="mt-4 rounded-xl border border-teal-500/40 bg-[#0b2432] p-4">
      <h3 className="flex items-center gap-2 font-bold text-teal-200"><Sparkles size={17}/> AI Answer · {aiReply.status==="answered"?"Source-grounded":"Not active"}</h3>
      <p className="mt-2 text-xs text-slate-300">Question: {aiReply.question}</p>
      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7">{aiReply.answer||aiReply.message}</p>
      {!!aiReply.sources.length&&<div className="mt-4 space-y-2"><h4 className="text-sm font-semibold">Knowledge Hub citations</h4>{aiReply.sources.map(src=><Link key={src.number} href={src.url} className="block rounded-lg border border-slate-600 p-3 text-xs text-cyan-200">[{src.number}] {src.title} · {src.sourceStatus}</Link>)}</div>}
      {aiReply.status!=="answered"&&<p className="mt-3 text-xs text-amber-200">AI generation is unavailable. Search KH sources still works using the purple Search KH button.</p>}
     </section>}

     {!thread.length&&<div className="mt-6 rounded-xl border border-dashed border-slate-600 p-6 text-center text-sm text-slate-400"><Sparkles className="mx-auto mb-2 text-violet-300"/> Search KH source entries and citations. The optional AI button produces a grounded answer only when the protected server configuration is enabled.</div>}
     <div className="mt-5 space-y-5" aria-live="polite">{thread.map((reply,i)=><article key={i} className="min-w-0 rounded-xl border border-slate-700 bg-[#0d152c] p-3 sm:p-4">
      <div className="rounded-lg bg-[#263053] p-3 text-sm font-semibold text-white">You: {reply.question}</div>
      {reply.results.length?<div className="mt-4 space-y-3">
       <p className="text-xs text-slate-400">{reply.results.length} matching reference entries · Not a synthesized answer</p>
       {reply.results.map(h=><section key={h.id} className="min-w-0 rounded-xl border border-violet-500/25 bg-[#151f39] p-4">
        <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300">{h.category}</span>
        <h3 className="mt-1 break-words font-bold">{h.title}</h3>
        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-200">{h.description}</p>
        {!!h.details.length&&<details className="mt-3 text-sm text-slate-300"><summary className="cursor-pointer font-medium text-violet-200">Reference details ({h.details.length})</summary><ul className="mt-2 list-inside list-disc space-y-2">{h.details.map((x,j)=><li key={j} className="break-words">{x}</li>)}</ul></details>}
        {h.packageDetails&&<div className="mt-4 space-y-3 rounded-xl border border-cyan-500/30 bg-[#0b1730] p-3">
         <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-900/70 p-3"><p className="text-[11px] text-slate-400">KH monthly rental</p><strong className="mt-1 block text-lg text-cyan-200">{h.packageDetails.rentalLkr===null?"N/A":"Rs. "+h.packageDetails.rentalLkr.toLocaleString("en-LK")}</strong></div>
          <div className="rounded-lg bg-slate-900/70 p-3"><p className="text-[11px] text-slate-400">Included channel rows</p><strong className="mt-1 block text-lg text-teal-200">{h.packageDetails.includedCount}</strong></div>
          <div className="rounded-lg bg-slate-900/70 p-3"><p className="text-[11px] text-slate-400">Extra-charge rows</p><strong className="mt-1 block text-lg text-amber-200">{h.packageDetails.extraChargeCount}</strong></div>
         </div>
         <p className="text-xs text-slate-400">Source header: SD {h.packageDetails.sd}, HD {h.packageDetails.hd} · Other/unconfirmed cells: {h.packageDetails.unconfirmedCount}</p>
         <details className="text-sm text-slate-200"><summary className="cursor-pointer font-semibold text-teal-200">View included channel examples ({Math.min(h.packageDetails.includedCount,15)} shown)</summary>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">{h.packageDetails.includedChannels.map(c=><li key={c.number+"-"+c.name} className="rounded-lg border border-slate-700 p-2 text-xs">CH {c.number} · {c.name}</li>)}</ul>
         </details>
         <details className="text-sm text-slate-200"><summary className="cursor-pointer font-semibold text-amber-200">View extra-charge channel examples ({Math.min(h.packageDetails.extraChargeCount,15)} shown)</summary>
          <ul className="mt-2 space-y-2">{h.packageDetails.extraChargeChannels.map(c=><li key={c.number+"-"+c.name} className="rounded-lg border border-slate-700 p-2 text-xs">CH {c.number} · {c.name} — {c.packageCell||c.referencePrice}</li>)}</ul>
         </details>
         <p className="text-xs text-amber-200">Knowledge Hub reference data; confirm current prices, taxes and channel availability.</p>
        </div>}
        <p className="mt-3 break-words text-xs text-amber-200">Status: {h.sourceStatus}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold"><Link href={h.url} className="inline-flex items-center gap-1 text-cyan-300 underline"><BookOpen size={14}/> Open cited KH source</Link>
         {h.category==="Guided SOP"&&<button type="button" className="inline-flex items-center gap-1 text-teal-300 underline" onClick={()=>void copyDraft(h)}><Copy size={14}/> Copy reference TT draft</button>}
        </div>
       </section>)}
      </div>:<p className="mt-3 text-sm text-amber-200">No matching source entries. Please report a knowledge gap rather than inventing an answer.</p>}
      <button type="button" onClick={()=>report(reply.question)} className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-amber-500/40 px-3 py-2 text-sm text-amber-200"><ThumbsDown size={15}/> Missing / incorrect answer</button>
     </article>)}</div>
    </section>
    <section className="rounded-2xl border border-slate-700 bg-[#131d39] p-4 sm:p-5">
     <h2 className="flex items-center gap-2 font-bold"><Workflow size={20} className="text-cyan-300"/> Guided Trouble Ticket Workflow</h2>
     <p className="mt-2 text-sm text-slate-400">The existing step-by-step SOP and copyable TT template remain available. Tickets are not auto-created, submitted, or routed.</p>
     <Link href="/knowledge-hub/agent-toolkit" className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold">Open Guided Resolution Toolkit</Link>
    </section>
   </div>
   <aside className="min-w-0 space-y-5">
    <section className="rounded-2xl border border-slate-700 bg-[#131d39] p-4 sm:p-5">
     <h2 className="flex items-center gap-2 font-bold"><MessageSquare size={20} className="text-cyan-300"/>{words.gaps}</h2>
     <p className="mt-2 text-xs text-slate-400">Saved only in browser localStorage. No central submission, reviewer notification, or SharePoint publishing exists in this demo.</p>
     <button type="button" onClick={()=>{setGapTopic(input);setShowGap(true)}} className="mt-4 w-full rounded-xl border border-violet-500/50 bg-violet-500/20 px-4 py-3 text-sm font-bold">+ Create Gap Draft</button>
     {showGap&&<div className="mt-4 space-y-3 rounded-xl border border-slate-600 p-3">
      <label className="block text-xs text-slate-300">Topic / Missing Question<input value={gapTopic} onChange={e=>setGapTopic(e.target.value.slice(0,180))} className="mt-1 w-full rounded-lg border border-slate-600 bg-[#0c152b] p-3 text-sm"/></label>
      <label className="block text-xs text-slate-300">Issue Type<select value={gapProblem} onChange={e=>setGapProblem(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-[#0c152b] p-3 text-sm"><option>Missing answer</option><option>Incorrect price</option><option>Outdated content</option><option>Missing source</option><option>Incorrect SOP</option></select></label>
      <div className="flex gap-2"><button onClick={saveGap} className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold">Save local draft</button><button onClick={()=>setShowGap(false)} className="rounded-lg border border-slate-600 px-4 py-2 text-xs">Cancel</button></div>
     </div>}
     {notice&&<p role="status" className="mt-3 break-words text-xs text-teal-200">{notice}</p>}
     {gaps.length?<><div className="mt-4 space-y-2">{gaps.slice(0,6).map(g=><div key={g.id} className="rounded-lg border border-slate-700 p-3 text-xs"><p className="break-words font-bold">{g.topic}</p><p className="mt-1 text-slate-400">{g.problem} · LOCAL DRAFT</p></div>)}</div>
      <div className="mt-3 flex flex-wrap gap-2"><button onClick={downloadGaps} className="inline-flex items-center gap-1 rounded-lg border border-teal-500/50 px-3 py-2 text-xs text-teal-300"><Download size={14}/> Export drafts (JSON)</button><button onClick={()=>{setGaps([]);try{localStorage.removeItem(gapKey)}catch{}setNotice("Local drafts cleared.")}} className="rounded-lg border border-red-500/40 px-3 py-2 text-xs text-red-300">Clear local drafts</button></div>
     </>:<p className="mt-4 text-xs text-slate-500">No drafts on this browser.</p>}
    </section>
    <section className="rounded-2xl border border-slate-700 bg-[#131d39] p-4 sm:p-5">
     <h2 className="flex items-center gap-2 font-bold"><ClipboardCheck size={20} className="text-violet-300"/> Session Search Analytics</h2>
     <p className="mt-2 text-xs text-slate-400">Measured in this browser session only. No fabricated production performance statistics.</p>
     <div className="mt-4 grid grid-cols-2 gap-3">{[["Queries",metrics.asked],["With matches",metrics.matched],["No match",metrics.unmatched],["Avg. request time",metrics.asked?Math.round(metrics.totalMs/metrics.asked)+" ms":"—"]].map(([k,v])=><div key={k} className="rounded-xl border border-slate-700 bg-[#0b1429] p-3"><p className="text-xs text-slate-400">{k}</p><p className="mt-1 text-xl font-extrabold">{v}</p></div>)}</div>
     <p className="mt-3 text-xs text-slate-400">A match does not imply answer accuracy, correctness, or customer resolution.</p>
    </section>
    <section className="rounded-2xl border border-slate-700 bg-[#131d39] p-4 sm:p-5">
     <h2 className="font-bold">Source & Publication Controls</h2>
     <p className="mt-2 text-sm text-slate-400">Catalogue entries can be read from KH, but this demo cannot approve or publish changes. Genuine reviewer workflows require authentication, database-backed versioning and owner approval.</p>
     <Link href="/knowledge-hub" className="mt-3 inline-block text-sm font-bold text-cyan-300 underline">Go to Knowledge Hub</Link>
    </section>
   </aside>
  </div>
  <footer className="mt-8 border-t border-slate-700 pt-5 text-xs text-slate-500">Reference assistant only · No PII, real 3CX call monitoring, actual TT submission, reviewer publishing or production system connection.</footer>
 </div></main>;
}
