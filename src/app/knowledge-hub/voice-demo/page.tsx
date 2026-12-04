"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, AudioLines, BookOpen, Check, CheckCircle2,
  Copy, Headphones, Mic, MicOff, Pause, Radio, RotateCcw,
  Send, ShieldCheck, Sparkles, Volume2, VolumeX, Waves,
} from "lucide-react";
import st from "./voice-demo.module.css";

type Match = {
  intent: string; category: string; title: string; answer: string;
  points: string[]; source: string; sourceUrl: string; dateNote: string;
  confidence: "MATCHED_SOURCE" | "NO_MATCH";
};
type Entry = { id: number; from: "user" | "assistant"; text: string; at: string; match?: Match };
type Result = { isFinal: boolean; 0: { transcript: string } };
type SpeechEvent = { results: ArrayLike<Result>; resultIndex: number };
type Recognition = {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((event: SpeechEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void;
};
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

const PRESETS = [
  { id: "trio", title: "Trio Shine package", sub: "Benefits & pricing", prompt: "What are the benefits and price of Trio Shine?", icon: Sparkles },
  { id: "peo", title: "PEO TV connection", sub: "Upgrade charges", prompt: "What is the existing Fibre PEO TV upgrade fee?", icon: Radio },
  { id: "fibre", title: "Unlimited Home", sub: "Broadband details", prompt: "Tell me about the Fibre Unlimited Home broadband package", icon: Waves },
  { id: "calling", title: "Calling charges", sub: "Megaline voice rates", prompt: "What are the Megaline calling charges?", icon: Headphones },
] as const;

const waveBars = [10,17,23,12,28,41,21,35,17,47,32,18,43,29,54,24,39,20,46,26,55,34,19,40,29,48,22,35,16,26,12];
const stamp = () => new Date().toLocaleTimeString("en-LK", {hour: "2-digit", minute: "2-digit"});

export default function VoiceDemo() {
  const [question, setQuestion] = useState("");
  const [interim, setInterim] = useState("");
  const [messages, setMessages] = useState<Entry[]>([]);
  const [current, setCurrent] = useState<Match | null>(null);
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [supported, setSupported] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const seq = useRef(0);
  const recognition = useRef<Recognition | null>(null);
  const scroller = useRef<HTMLDivElement | null>(null);
  const speakingText = useRef("");
  const busyRef = useRef(false);

  useEffect(() => {
    const sw = window as SpeechWindow;
    setSupported(Boolean(sw.SpeechRecognition || sw.webkitSpeechRecognition));
    return () => { recognition.current?.stop(); window.speechSynthesis?.cancel(); };
  }, []);
  useEffect(() => {
    scroller.current?.scrollTo({top: scroller.current.scrollHeight, behavior: "smooth"});
  }, [messages, interim, busy]);

  const stopSpeech = () => { window.speechSynthesis?.cancel(); setSpeaking(false); };
  const speak = useCallback((value: string) => {
    if (muted || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = "en-US";
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [muted]);

  const submit = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text || busyRef.current) return;
    busyRef.current = true;
    recognition.current?.stop();
    setListening(false);
    setInterim("");
    setQuestion("");
    setError("");
    setBusy(true);
    stopSpeech();
    setMessages(old => [...old, {id: ++seq.current, from: "user", text, at: stamp()}]);
    try {
      const response = await fetch("/api/knowledge-hub/voice-demo", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({question: text})
      });
      if (!response.ok) throw new Error("Request unsuccessful");
      const payload = await response.json() as { match: Match };
      setCurrent(payload.match);
      setMessages(old => [...old, {id: ++seq.current, from: "assistant", text: payload.match.answer, at: stamp(), match: payload.match}]);
      speakingText.current = payload.match.answer;
      if (payload.match.confidence === "MATCHED_SOURCE") speak(payload.match.answer);
    } catch {
      setError("Knowledge lookup failed. Please retry or select a demo scenario.");
      setMessages(old => [...old, {id: ++seq.current, from: "assistant", text: "The knowledge service is temporarily unavailable. No answer was generated.", at: stamp()}]);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [speak]);

  const toggleMic = () => {
    if (listening) { recognition.current?.stop(); setListening(false); setInterim(""); return; }
    if (busyRef.current) return;
    const sw = window as SpeechWindow;
    const RecognitionClass = sw.SpeechRecognition || sw.webkitSpeechRecognition;
    if (!RecognitionClass) { setError("Microphone speech recognition is not available. Try Chrome or use text input."); return; }
    stopSpeech();
    try {
      const engine = new RecognitionClass();
      engine.lang = "en-US";
      engine.continuous = false;
      engine.interimResults = true;
      engine.onresult = event => {
        let preview = "";
        for (let index = event.resultIndex; index < event.results.length; index++) {
          const result = event.results[index];
          if (result.isFinal) {
            engine.onend = null;
            engine.stop();
            void submit(result[0].transcript);
            return;
          }
          preview += result[0].transcript;
        }
        setInterim(preview);
      };
      engine.onerror = ev => { setListening(false); setInterim(""); setError("Microphone: " + ev.error + ". You can use typed input."); };
      engine.onend = () => { setListening(false); setInterim(""); };
      recognition.current = engine;
      setError("");
      engine.start();
      setListening(true);
    } catch {
      setListening(false);
      setError("Unable to start microphone. Check browser permissions.");
    }
  };

  const restart = () => {
    recognition.current?.stop();
    stopSpeech();
    setListening(false);
    setInterim("");
    setQuestion("");
    setMessages([]);
    setCurrent(null);
    setError("");
    setCopied(false);
  };
  const copy = async () => {
    if (!current) return;
    try {
      await navigator.clipboard.writeText([current.title, current.answer, ...current.points, current.dateNote, current.sourceUrl].join("\n"));
      setCopied(true);
    } catch { setError("Copy permission denied. Please copy from the response directly."); }
  };
  const isActive = listening || speaking;

  return (
    <div className={st.shell}>
      <div className={st.wrap}>
        <header className={st.top}>
          <div className={st.brand}>
            <Link href="/knowledge-hub" className={st.back} aria-label="Back to Knowledge Hub"><ArrowLeft size={17}/></Link>
            <div className={st.logo}><AudioLines size={21}/></div>
            <div>
              <div style={{fontWeight:850,fontSize:14,letterSpacing:"-.025em"}}>SMART <span style={{color:"#ad9bff"}}>PEARL</span></div>
              <div className={st.eyebrow} style={{fontSize:9,marginTop:3}}>KNOWLEDGE INTELLIGENCE</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <span className={st.status}><span className={st.dot}/> Interactive prototype</span>
            <Link className={st.status} href="/knowledge-hub" style={{textDecoration:"none"}}>Knowledge Hub <ArrowRight size={13}/></Link>
          </div>
        </header>

        <div className={st.heading}>
          <div className={st.eyebrow} style={{color:"#a994ff"}}>✦ &nbsp; THE FUTURE OF AGENT ASSISTANCE</div>
          <h1>Meet your <span>Voice AI Assistant.</span></h1>
          <p>A beautifully simple way to discover telecom knowledge. Ask your question, hear the answer, and explore trusted information — all in one intelligent workspace.</p>
          <div className={st.featurePills}><span>✦ Natural voice input</span><span>◉ Knowledge-powered</span><span>⌁ Instant insights</span><span>◇ Source-aware</span></div>
        </div>

        <div className={st.stage}>
          <section className={st.panel+" "+st.voicePanel} aria-label="Voice assistant">
            <div className={st.panelTop}>
              <div className={st.eyebrow}>INTERACTIVE VOICE EXPERIENCE</div>
              <span className={st.liveTag}><span className={st.dot}/>{listening ? "LISTENING" : busy ? "PROCESSING" : speaking ? "SPEAKING" : "READY TO TALK"}</span>
            </div>

            <div className={st.orbArea}>
              <div className={st.orbRing}/>
              <div className={st.orbRing+" "+st.orbRing2}/>
              <div className={st.orbRing+" "+st.orbRing3}/>
              <button type="button" onClick={toggleMic} disabled={busy} className={st.orb+(isActive?" "+st.orbActive:"")} aria-label={listening?"Stop listening":"Start listening"} title={listening?"Stop microphone":"Start microphone"}>
                {listening?<MicOff size={40} className={st.orbIcon}/>:<Mic size={40} className={st.orbIcon}/>}
                <span className={st.orbSmall}>{listening?"TAP TO STOP":"TAP TO SPEAK"}</span>
              </button>
            </div>

            <div className={st.stateText}>
              <strong>{listening ? "I'm listening..." : busy ? "Finding the right answer..." : speaking ? "Speaking your answer" : messages.length ? "What else can I help with?" : "Your assistant is ready"}</strong>
              <p>{interim ? '“'+interim+'”' : listening ? "Ask your question in English" : "Click the glowing orb to start a voice conversation"}</p>
              <div className={st.wave+(isActive?"":" "+st.waveOff)} aria-hidden="true">
                {waveBars.map((n,i)=><span key={i} style={{height:n+"px",animationDelay:(i*59)+"ms"}}/>)}
              </div>
            </div>

            <div className={st.voiceControls}>
              <button type="button" className={st.roundBtn} onClick={() => {setMuted(v=>!v);stopSpeech();}} title={muted?"Unmute responses":"Mute responses"} aria-label={muted?"Unmute voice":"Mute voice"}>{muted?<VolumeX size={17}/>:<Volume2 size={17}/>}</button>
              <button type="button" className={st.roundBtn} onClick={() => {if(speaking){stopSpeech();}else if(current){speak(speakingText.current);}}} disabled={!current||busy} title={speaking?"Stop voice response":"Replay voice response"} aria-label={speaking?"Stop speaking":"Replay response"}>{speaking?<Pause size={17}/>:<AudioLines size={17}/>}</button>
              <button type="button" className={st.roundBtn} onClick={restart} title="Start a new conversation" aria-label="Reset demo"><RotateCcw size={17}/></button>
            </div>
            <div className={st.steps}><b>01 Listen</b> <ArrowRight size={12}/> <b>02 Understand</b> <ArrowRight size={12}/> <b>03 Retrieve</b> <ArrowRight size={12}/> <b>04 Respond</b></div>
          </section>

          <section className={st.panel+" "+st.conversation} aria-label="Demo conversation">
            <div className={st.convTop}>
              <div><h2 className={st.sectionTitle}>Conversation</h2><p className={st.subtle}>Your knowledge session</p></div>
              <div className={st.ghost}><Headphones size={15}/><span style={{fontSize:10,fontWeight:750}}>VOICE DEMO</span></div>
            </div>
            <div className={st.thread} ref={scroller}>
              {messages.length===0 ? <div className={st.emptyThread}>
                <div className={st.cardSmall}><Sparkles size={25} color="#b1a1ff"/></div>
                <strong>Start a conversation</strong>
                <p>Try the microphone, type a question below, or pick one of our suggested demos.</p>
              </div> : messages.map(item=><div key={item.id} className={st.bubble+" "+(item.from==="user"?st.bubbleUser:st.bubbleBot)}>
                <div className={st.bubbleMeta}>{item.from==="user"?<Mic size={12}/>:<Sparkles size={12}/>} {item.from==="user"?"YOU":"SMART PEARL"} <span style={{marginLeft:"auto"}}>{item.at}</span></div>
                {item.text}
                {item.match&&<div style={{display:"flex",gap:6,marginTop:11}}>
                  <span className={st.insightBadge}>{item.match.confidence==="MATCHED_SOURCE"?"✓ Source matched":"Knowledge gap"}</span>
                </div>}
              </div>)}
              {busy&&<div className={st.typing}>Searching trusted knowledge…</div>}
              {interim&&<div className={st.typing}>Heard: {interim}</div>}
            </div>
            <div className={st.inputWrap}>
              {error&&<div role="alert" className={st.error}>{error}</div>}
              <form onSubmit={e=>{e.preventDefault();void submit(question);}} className={st.inputBox}>
                <button type="button" aria-label={listening?"Stop microphone":"Start microphone"} title={listening?"Stop microphone":"Start microphone"} onClick={toggleMic} className={st.ghost} disabled={busy} style={{color:listening?"#ff9ba8":"#adabf8",padding:10}}>{listening?<MicOff size={17}/>:<Mic size={17}/>}</button>
                <input value={question} onChange={e=>setQuestion(e.target.value)} maxLength={500} placeholder="Ask about Trio, Fibre, Voice or PEO TV…" aria-label="Ask a knowledge question" disabled={busy}/>
                <button className={st.send} aria-label="Send" type="submit" disabled={!question.trim()||busy}><Send size={17}/></button>
              </form>
              <div className={st.miniInput}><span>{supported?"Microphone ready in this browser":"Use text or scenarios if speech isn't supported"}</span><span>English demo · No customer data</span></div>
            </div>
          </section>
        </div>

        <div className={st.lower}>
          <section className={st.panel+" "+st.lowerPanel}>
            <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center"}}>
              <div><h2 className={st.sectionTitle}>Explore a conversation</h2><p className={st.subtle}>Try a ready-to-run scenario</p></div>
              <span className={st.eyebrow} style={{fontSize:9}}>QUICK START</span>
            </div>
            <div className={st.scenarioGrid}>
              {PRESETS.map(p=>{const Icon=p.icon;return <button type="button" key={p.id} disabled={busy} className={st.scenario} onClick={()=>void submit(p.prompt)}>
                <div className={st.scenarioIcon}><Icon size={18}/></div>
                <div style={{flex:1}}><span className={st.scenarioTitle}>{p.title}</span><span className={st.scenarioSub}>{p.sub}</span></div>
                <ArrowRight size={14} color="#8e99bd"/>
              </button>;})}
            </div>
          </section>
          <section className={st.panel+" "+st.lowerPanel}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10}}>
              <div><h2 className={st.sectionTitle}>Knowledge insights</h2><p className={st.subtle}>Source-linked context from your catalog</p></div>
              <BookOpen size={19} color="#b8a5ff"/>
            </div>
            {current ? <div className={st.insight}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:12}}>
                <span className={st.insightBadge}>{current.confidence==="MATCHED_SOURCE"?"✓ SOURCE MATCHED":"REVIEW NEEDED"}</span>
                <span className={st.eyebrow} style={{fontSize:9}}>{current.category}</span>
              </div>
              <h3 className={st.sectionTitle} style={{marginBottom:12}}>{current.title}</h3>
              {current.points.slice(0,5).map((point,i)=><div key={i} className={st.insightRow}><CheckCircle2 size={15} color="#7cdbc2" style={{flexShrink:0,marginTop:1}}/>{point}</div>)}
              <p className={st.note} style={{marginTop:12}}>{current.dateNote}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:4}}>
                <Link href={current.sourceUrl} className={st.insightLink}>View source <ArrowRight size={13}/></Link>
                <button type="button" className={st.ghost} style={{marginTop:11,fontSize:11}} onClick={()=>void copy()}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?"Copied":"Copy answer"}</button>
              </div>
            </div> : <div className={st.insightEmpty}>
              <div className={st.cardSmall} style={{display:"inline-flex",marginBottom:12}}><BookOpen color="#9697cb" size={22}/></div>
              <p>Ask a question to see matching product benefits, tariffs and source references here.</p>
            </div>}
          </section>
        </div>
        <div className={st.foot}>
          <span>© SMART PEARL · VOICE EXPERIENCE</span>
          <span><ShieldCheck size={12} style={{display:"inline",verticalAlign:"-2px"}}/> Browser speech + rule-based knowledge retrieval · Demo only · No real 3CX calls or generative AI connected</span>
        </div>
      </div>
    </div>
  );
}
