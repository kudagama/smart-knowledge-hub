"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, AudioLines, BookOpen, Check, ChevronRight, CircleHelp,
  ClipboardCopy, Headphones, Keyboard, Mic, MicOff, Pause, Play, Radio,
  RotateCcw, Send, ShieldCheck, Sparkles, Volume2, VolumeX, Waves, Zap
} from "lucide-react";

type KnowledgeMatch = {
  intent:string; category:string; title:string; answer:string; points:string[];
  source:string; sourceUrl:string; dateNote:string; confidence:"MATCHED_SOURCE"|"NO_MATCH";
};
type Message = {id:number;role:"customer"|"assistant";text:string;match?:KnowledgeMatch;time:string};
type SpeechResultEvent = {results:ArrayLike<{isFinal:boolean;0:{transcript:string}}>;resultIndex:number};
type BrowserRecognition = {
  lang:string; continuous:boolean; interimResults:boolean;
  onresult:((event:SpeechResultEvent)=>void)|null;
  onerror:((event:{error:string})=>void)|null;
  onend:(()=>void)|null;
  start:()=>void;stop:()=>void;
};

const EXAMPLES = [
  {id:"trio",icon:"spark",tag:"Bundle intelligence",title:"Trio Shine benefits",text:"What are the benefits and price of Trio Shine?",color:"from-sky-500 to-blue-600"},
  {id:"peo",icon:"tv",tag:"Tariff clarification",title:"PEO TV upgrade",text:"What is the existing Fibre PEO TV upgrade fee?",color:"from-violet-500 to-fuchsia-600"},
  {id:"fibre",icon:"fiber",tag:"Package discovery",title:"Unlimited Home",text:"Tell me about the Fibre Unlimited Home broadband package",color:"from-cyan-500 to-teal-600"},
  {id:"voice",icon:"phone",tag:"Voice & call charges",title:"Megaline call rates",text:"What are the Megaline calling charges?",color:"from-amber-500 to-orange-600"},
] as const;

const clock=()=>new Date().toLocaleTimeString("en-LK",{hour:"2-digit",minute:"2-digit"});
const bars=[11,24,16,36,27,47,23,34,52,25,40,20,55,32,46,24,38,18,45,30,14,39,21,50,27,32,17,40,25,13,34,20,46,23,31,15];

export default function VoiceDemoPage() {
  const [question,setQuestion]=useState("");
  const [partial,setPartial]=useState("");
  const [messages,setMessages]=useState<Message[]>([]);
  const [current,setCurrent]=useState<KnowledgeMatch|null>(null);
  const [busy,setBusy]=useState(false);
  const [listening,setListening]=useState(false);
  const [speaking,setSpeaking]=useState(false);
  const [muted,setMuted]=useState(false);
  const [error,setError]=useState("");
  const [recognitionAvailable,setRecognitionAvailable]=useState(false);
  const recognition=useRef<BrowserRecognition|null>(null);
  const scrollRef=useRef<HTMLDivElement|null>(null);
  const nextId=useRef(0);

  useEffect(()=>{
    if(typeof window!=="undefined") {
      const w=window as typeof window & {SpeechRecognition?:new()=>BrowserRecognition;webkitSpeechRecognition?:new()=>BrowserRecognition};
      setRecognitionAvailable(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    }
    return ()=>{recognition.current?.stop();if(typeof window!=="undefined")window.speechSynthesis?.cancel();};
  },[]);
  useEffect(()=>{scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:"smooth"});},[messages,partial]);

  const speak=useCallback((text:string)=>{
    if(muted||typeof window==="undefined"||!("speechSynthesis" in window))return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang="en-US";utterance.rate=0.97;utterance.pitch=1;
    utterance.onstart=()=>setSpeaking(true);
    utterance.onend=()=>setSpeaking(false);
    utterance.onerror=()=>setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  },[muted]);

  const submit=useCallback(async(raw:string)=>{
    const value=raw.trim();
    if(!value||busy)return;
    setListening(false);setPartial("");setQuestion("");setError("");setBusy(true);
    setMessages(old=>[...old,{id:++nextId.current,role:"customer",text:value,time:clock()}]);
    try {
      const res=await fetch("/api/knowledge-hub/voice-demo",{
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:value})
      });
      if(!res.ok)throw new Error("Knowledge endpoint returned "+res.status);
      const payload=await res.json() as {match:KnowledgeMatch};
      setCurrent(payload.match);
      setMessages(old=>[...old,{id:++nextId.current,role:"assistant",text:payload.match.answer,match:payload.match,time:clock()}]);
      if(payload.match.confidence==="MATCHED_SOURCE")speak(payload.match.answer);
    }catch {
      setError("Knowledge lookup failed. Check your connection or try a demo scenario again.");
      setMessages(old=>[...old,{id:++nextId.current,role:"assistant",text:"The knowledge service is unavailable. No answer was generated.",time:clock()}]);
    }finally{setBusy(false);}
  },[busy,speak]);

  const toggleListening=()=>{
    if(listening){recognition.current?.stop();setListening(false);setPartial("");return;}
    if(busy)return;
    const w=window as typeof window & {SpeechRecognition?:new()=>BrowserRecognition;webkitSpeechRecognition?:new()=>BrowserRecognition};
    const SpeechEngine=w.SpeechRecognition||w.webkitSpeechRecognition;
    if(!SpeechEngine){setError("Microphone transcription is unsupported in this browser. Use text or the scenario buttons.");return;}
    try {
      const engine=new SpeechEngine();
      engine.lang="en-US";engine.continuous=false;engine.interimResults=true;
      engine.onresult=(event)=>{
        let interim="";
        for(let i=event.resultIndex;i<event.results.length;i++){
          const item=event.results[i];
          if(item.isFinal){engine.stop();void submit(item[0].transcript);}
          else interim+=item[0].transcript;
        }
        setPartial(interim);
      };
      engine.onerror=(event)=>{setListening(false);setPartial("");setError("Voice capture: "+event.error+". Use keyboard input if microphone permission is unavailable.");};
      engine.onend=()=>{setListening(false);setPartial("");};
      recognition.current=engine;setError("");engine.start();setListening(true);
    }catch {setError("Microphone could not start. Please allow access or use typed input.");setListening(false);}
  };

  const reset=()=>{
    recognition.current?.stop();
    window.speechSynthesis?.cancel();
    setMessages([]);setCurrent(null);setQuestion("");setPartial("");setError("");setListening(false);setBusy(false);setSpeaking(false);
  };
  const copyResponse=async()=>{
    if(!current)return;
    try{await navigator.clipboard.writeText([current.title,current.answer,...current.points,current.dateNote,current.sourceUrl].join("\n"));}catch{setError("Copy was blocked by browser permissions.");}
  };

  return (
    <div className="min-h-screen w-full overflow-y-auto bg-[#080e1d] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-64 left-[30%] h-[500px] w-[500px] rounded-full bg-cyan-600/10 blur-[120px]"/>
        <div className="absolute bottom-[-280px] right-[-160px] h-[550px] w-[550px] rounded-full bg-violet-700/10 blur-[130px]"/>
      </div>
      <div className="relative mx-auto max-w-[1530px] px-4 pb-12 sm:px-7">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-5">
          <div className="flex items-center gap-3">
            <Link href="/knowledge-hub" aria-label="Back to Knowledge Hub"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:bg-white/10 hover:text-white"><ArrowLeft className="h-4 w-4"/></Link>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20"><AudioLines className="h-5 w-5"/></div>
            <div>
              <div className="text-sm font-black tracking-tight">Smart Knowledge Hub <span className="text-cyan-400">/ Voice Studio</span></div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-slate-400">SMART PEARL • COMPETITION SHOWCASE</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[11px] font-bold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Knowledge API ready</span>
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-bold text-slate-300"><ShieldCheck className="h-3.5 w-3.5"/> Interactive demo • No live call access</span>
          </div>
        </header>

        <section className="grid gap-7 pb-8 pt-9 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5"/> Next-generation agent intelligence demo
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.09]">Knowledge that <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">speaks back.</span></h1>
            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Ask a telecom product question by voice or text. Watch the assistant recognize the request, retrieve a matching Knowledge Hub record and display a source-grounded answer.</p>
            <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-slate-300">
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-cyan-400"/> Voice-to-text*</span>
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-cyan-400"/> Knowledge matching</span>
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-cyan-400"/> Source traceability</span>
              <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-cyan-400"/> Spoken answers*</span>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-white/[0.02] p-5 shadow-2xl">
            <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-300">VOICE ACTIVITY</span><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${listening?"bg-rose-500/15 text-rose-300":"bg-white/10 text-slate-400"}`}>{listening?"LISTENING":"STANDBY"}</span></div>
            <div className="my-5 flex h-28 items-center justify-center gap-[4px] overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400/5 via-blue-500/5 to-violet-400/5">
              {bars.map((h,i)=><span key={i} className={`w-[5px] rounded-full bg-gradient-to-t from-blue-600 to-cyan-300 ${listening||speaking?"animate-pulse":"opacity-65"}`} style={{height:(listening||speaking?h:Math.max(8,h*.4))+"px",animationDelay:(i*37)+"ms"}}/>)}
            </div>
            <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-slate-400"><Waves className="h-4 w-4"/> Audio visualization</span><span className="font-bold text-cyan-300">{listening?"Mic active":speaking?"Speaking":"Ready for input"}</span></div>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-500">Illustrative waveform; not a live audio signal meter. Browser speech support varies.</p>
          </div>
        </section>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.95fr)]">
          <div className="space-y-5">
            <section className="overflow-hidden rounded-[24px] border border-white/10 bg-[#101a2d] shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div><h2 className="text-sm font-black">Conversation workspace</h2><p className="mt-1 text-[11px] text-slate-400">Customer query → knowledge match → assisted answer</p></div>
                <button onClick={reset} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[11px] font-bold text-slate-300 hover:bg-white/10"><RotateCcw className="h-3.5 w-3.5"/> Reset</button>
              </div>
              <div ref={scrollRef} className="min-h-[300px] max-h-[440px] space-y-5 overflow-y-auto p-5 sm:p-6">
                {messages.length===0 && <div className="flex h-[245px] flex-col items-center justify-center gap-3 text-center">
                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4"><Headphones className="h-7 w-7 text-cyan-300"/></div>
                  <h3 className="text-base font-black">Start a knowledge conversation</h3>
                  <p className="max-w-xs text-xs leading-5 text-slate-400">Choose a competition scenario below, type a question or tap the microphone to try voice capture.</p>
                </div>}
                {messages.map(msg=>(
                  <div key={msg.id} className={`flex ${msg.role==="customer"?"justify-end":"justify-start"}`}>
                    <div className={`max-w-[92%] rounded-2xl p-4 sm:max-w-[85%] ${msg.role==="customer"?"rounded-tr-sm bg-gradient-to-br from-blue-600 to-indigo-700":"rounded-tl-sm border border-white/10 bg-white/[0.07]"}`}>
                      <div className="mb-2 flex items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-widest opacity-70">
                        <span>{msg.role==="customer"?"Customer / Agent prompt":"Knowledge assistant"}</span><span>{msg.time}</span>
                      </div>
                      <p className="text-sm leading-6 text-slate-100">{msg.text}</p>
                      {msg.match && <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3 text-[10px]">
                        <span className="rounded-md bg-cyan-400/10 px-2 py-1 font-bold text-cyan-300">{msg.match.category}</span>
                        <span className="rounded-md bg-white/10 px-2 py-1 text-slate-300">{msg.match.confidence==="MATCHED_SOURCE"?"Source matched":"Knowledge gap"}</span>
                      </div>}
                    </div>
                  </div>
                ))}
                {busy && <div className="flex items-center gap-2 text-xs text-cyan-300"><span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400"/> Checking Knowledge Hub records…</div>}
                {partial && <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-xs text-cyan-200">Heard so far: {partial}</div>}
              </div>
              <div className="border-t border-white/10 bg-[#0b1426]/80 p-4 sm:p-5">
                {error && <p role="alert" className="mb-3 rounded-lg border border-rose-500/20 bg-rose-500/10 p-2 text-xs text-rose-200">{error}</p>}
                <form onSubmit={(e)=>{e.preventDefault();void submit(question);}} className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] p-2 focus-within:border-cyan-500/60">
                  <button type="button" onClick={toggleListening} title={listening?"Stop microphone":"Start microphone"} aria-label={listening?"Stop microphone":"Start microphone"} disabled={busy}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-all ${listening?"bg-rose-500 text-white animate-pulse":"bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25"}`}>
                    {listening?<MicOff className="h-5 w-5"/>:<Mic className="h-5 w-5"/>}
                  </button>
                  <input value={question} onChange={e=>setQuestion(e.target.value)} maxLength={500} disabled={busy} placeholder="Ask about Trio, Fibre, Voice, PEO TV..." aria-label="Knowledge question" className="h-11 min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-slate-500"/>
                  <button type="submit" disabled={busy||!question.trim()} aria-label="Send question" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-white disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4"/></button>
                </form>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-500">
                  <span className="flex items-center gap-1.5"><Keyboard className="h-3.5 w-3.5"/> {recognitionAvailable?"Microphone transcription available":"Text/scenario mode available"} • English voice demo</span>
                  <button type="button" onClick={()=>{setMuted(v=>!v);window.speechSynthesis?.cancel();setSpeaking(false);}} className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-300">
                    {muted?<VolumeX className="h-3.5 w-3.5"/>:<Volume2 className="h-3.5 w-3.5"/>}{muted?"Unmute answers":"Mute answers"}
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-[24px] border border-white/10 bg-[#101a2d] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-black">Demo scenarios</h2><p className="mt-1 text-xs text-slate-400">One-click flows built for the competition stage</p></div><span className="text-[10px] font-bold text-cyan-300">04 PRESET SCENARIOS</span></div>
              <div className="grid gap-3 sm:grid-cols-2">
                {EXAMPLES.map(ex=>(
                  <button key={ex.id} onClick={()=>void submit(ex.text)} disabled={busy} className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-400/35 hover:bg-white/[0.08] disabled:opacity-60">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${ex.color}`}>{ex.icon==="phone"?<PhoneIcon/>:<Sparkles className="h-4 w-4"/>}</span>
                    <span className="min-w-0 flex-1"><span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">{ex.tag}</span><span className="mt-1 block text-sm font-black text-white">{ex.title}</span><span className="mt-2 flex items-center gap-1 text-[10px] text-cyan-300">Run scenario <ChevronRight className="h-3 w-3"/></span></span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-5">
            <section className="overflow-hidden rounded-[24px] border border-white/10 bg-[#101a2d] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 p-5">
                <div><h2 className="text-sm font-black">Knowledge insight</h2><p className="mt-1 text-[11px] text-slate-400">Matched source & recommended information</p></div>
                <span className="rounded-lg bg-violet-500/10 p-2"><BookOpen className="h-4 w-4 text-violet-300"/></span>
              </div>
              {current ? <div className="space-y-5 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${current.confidence==="MATCHED_SOURCE"?"bg-emerald-500/15 text-emerald-300":"bg-amber-500/15 text-amber-300"}`}>{current.confidence==="MATCHED_SOURCE"?"SOURCE MATCHED":"REVIEW NEEDED"}</span>
                  <span className="text-[10px] font-bold uppercase text-slate-500">{current.intent.replaceAll("_"," ")}</span>
                </div>
                <h3 className="text-xl font-black tracking-tight">{current.title}</h3>
                <div className="space-y-3">
                  {current.points.map((p,i)=><div key={i} className="flex gap-2.5 text-xs leading-5 text-slate-300"><span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300"><Check className="h-3 w-3"/></span>{p}</div>)}
                </div>
                <div className="rounded-xl border border-amber-500/15 bg-amber-500/[0.06] p-3 text-xs leading-5 text-amber-100">{current.dateNote}</div>
                <div className="flex flex-wrap gap-2">
                  <Link href={current.sourceUrl} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-3 py-2.5 text-[11px] font-black text-white hover:opacity-90">Open knowledge source <ArrowRight className="h-3.5 w-3.5"/></Link>
                  <button onClick={()=>void copyResponse()} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2.5 text-[11px] font-black text-slate-200 hover:bg-white/10"><ClipboardCopy className="h-3.5 w-3.5"/> Copy</button>
                </div>
              </div> : <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><BookOpen className="h-6 w-6 text-slate-400"/></div>
                <p className="text-sm font-bold">Ready for knowledge retrieval</p><p className="text-xs leading-6 text-slate-500">Relevant product details and the original Knowledge Hub page will appear here when a scenario runs.</p>
              </div>}
            </section>
            <section className="rounded-[24px] border border-white/10 bg-[#101a2d] p-5">
              <h2 className="mb-4 text-sm font-black">Demo architecture</h2>
              <div className="space-y-1">
                {[{n:"01",name:"Capture",sub:"Browser mic or text input"},{n:"02",name:"Understand",sub:"Keyword / intent routing"},{n:"03",name:"Retrieve",sub:"Existing Knowledge Hub catalogs"},{n:"04",name:"Respond",sub:"Grounded summary + speech output"}].map((s,i)=>(
                  <div key={s.n}><div className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-3"><span className="font-mono text-xs font-black text-cyan-300">{s.n}</span><div><p className="text-xs font-bold">{s.name}</p><p className="text-[10px] text-slate-500">{s.sub}</p></div></div>{i<3&&<div className="ml-5 h-3 w-px bg-white/10"/>}</div>
                ))}
              </div>
            </section>
            <div className="flex gap-2 rounded-xl border border-cyan-500/15 bg-cyan-500/[0.05] p-4 text-xs leading-5 text-slate-400">
              <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"/>
              <p><strong className="text-cyan-200">Demo scope:</strong> voice recognition & speech playback use browser capabilities when supported. Answers are rules-based and drawn from the source catalogs. No generative model, 3CX stream, customer data or live call recording is connected. *Browser-dependent.</p>
            </div>
          </aside>
        </div>
        <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5 text-[10px] text-slate-500"><span>SMART PEARL • Voice Demo Experience</span><span>Built for a live knowledge-assist demonstration • Source-first design</span></footer>
      </div>
    </div>
  );
}
function PhoneIcon(){return <Radio className="h-4 w-4"/>;}
