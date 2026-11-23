"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, CreditCard, FileText, HeartPulse, Landmark, Pause, Phone, Play, Plus, ShieldCheck, Zap } from "lucide-react";
import { useReveal } from "@/components/animations/useReveal";
import manifest from "./manifest.json";
const CARDS = [
  { id: "ivr", title: "IVR replacement", body: "Answer inbound calls without a phone tree, from order status to fraud disputes.", tag: "Banking · Account question", icon: Phone, cat: Landmark },
  { id: "appointment", title: "Appointment scheduling", body: "Book, confirm, and reschedule appointments, including the ones a patient can’t afford to miss.", tag: "Healthcare · Appointment reminder", icon: CalendarDays, cat: Plus },
  { id: "afterhours", title: "After-hours & overflow coverage", body: "Cover nights, weekends, and surges, when the most urgent calls tend to come in.", tag: "Utilities · Storm outage", icon: Zap, cat: Zap },
  { id: "verification", title: "Verification & data collection", body: "Collect and verify details on the call, from identity checks to insurance claims.", tag: "Government · Income verification", icon: ShieldCheck, cat: FileText },
  { id: "payments", title: "Payments, billing, & collections", body: "Take payments over the phone and work every past-due account.", tag: "Healthcare · Billing", icon: CreditCard, cat: Plus },
  { id: "patientcare", title: "Patient care coordination", body: "Arrange rides to treatment, follow up after discharge, and answer questions about care.", tag: "Healthcare · Post-op check-in", icon: HeartPulse, cat: Plus }
];
const BARS = 38;
function bars(seed) {
  return Array.from({ length: BARS }, (_, i) => {
    const v = Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.37 + seed * 2.1));
    const env = 0.45 + 0.55 * Math.sin(i / (BARS - 1) * Math.PI);
    return Math.round(18 + 82 * v * env);
  });
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function VoiceUseCases() {
  const root = useRef(null);
  const audio = useRef(null);
  const [active, setActive] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  useReveal(root);
  const shapes = useMemo(() => CARDS.map((_, i) => bars(i * 1.7 + 0.6)), []);
  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    audio.current = a;
    const onTime = () => setTime(a.currentTime);
    const onEnd = () => {
      setPlaying(false);
      setTime(0);
      setActive(null);
    };
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    a.addEventListener("pause", onPause);
    a.addEventListener("play", onPlay);
    return () => {
      a.pause();
      a.removeAttribute("src");
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("play", onPlay);
    };
  }, []);
  const toggle = useCallback(
    (id) => {
      const a = audio.current;
      if (!a) return;
      if (active === id) {
        if (a.paused) void a.play().catch(() => void 0);
        else a.pause();
        return;
      }
      a.pause();
      a.src = `/audio/${id}.wav`;
      a.currentTime = 0;
      setActive(id);
      setTime(0);
      void a.play().catch(() => {
        setPlaying(false);
        setActive(null);
      });
    },
    [active]
  );
  const seek = (id, ratio) => {
    const a = audio.current;
    if (!a) return;
    if (active !== id) {
      a.pause();
      a.src = `/audio/${id}.wav`;
      setActive(id);
    }
    a.currentTime = ratio * manifest[id].duration;
    setTime(a.currentTime);
    void a.play().catch(() => void 0);
  };
  return <section ref={root} id="voice" aria-labelledby="voice-heading" className="section-x bg-background py-[clamp(1.5rem,3vw,2.75rem)]">
      <div>
        <p data-reveal className="eyebrow-sm flex items-center gap-3">Hear it live<span className="h-px w-8 bg-[#0f6b45]" /></p>
        <h2 id="voice-heading" data-reveal className="display-section mt-[calc(var(--u)*1)] text-[max(1.7rem,calc(var(--u)*3.05))]">
          One platform for{" "}
          <span className="relative inline-block text-[#0f6b45]">
            every call.
            <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full text-[#0f8f5a]">
              <path d="M2 8 C 70 1, 190 1, 298 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
      </div>

      <ul className="mt-[calc(var(--u)*2.2)] grid gap-[max(12px,calc(var(--u)*1.2))] sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, n) => {
    const m = manifest[c.id];
    const on = active === c.id;
    const progress = on ? Math.min(1, time / m.duration) : 0;
    const cue = on ? [...m.cues].reverse().find((q) => time >= q.start - 0.05) : void 0;
    const Icon = c.icon;
    const Cat = c.cat;
    const [industry, topic] = c.tag.split(" · ");
    return <li key={c.id} data-reveal className={`flex flex-col rounded-2xl border bg-white/75 p-[max(16px,calc(var(--u)*1.5))] shadow-[0_10px_30px_-22px_rgba(60,40,20,0.35)] transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-22px_rgba(15,107,69,0.35)] ${on ? "border-[#0f6b45]/50" : "border-border/70"}`}>
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#e3f1e0] text-[#0f6b45]">
                  <Icon size={22} strokeWidth={1.5} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[max(1rem,calc(var(--u)*1.3))] font-medium leading-tight tracking-[-0.015em]">{c.title}</h3>
                  <p className="mt-1.5 text-[max(0.8rem,calc(var(--u)*0.98))] leading-snug text-secondary">{c.body}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button
      type="button"
      onClick={() => toggle(c.id)}
      aria-label={`${on && playing ? "Pause" : "Play"} sample call: ${c.title}`}
      aria-pressed={on && playing}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full shadow-[0_6px_16px_-8px_rgba(40,30,20,0.5)] transition-colors duration-200 ${on ? "bg-[#0f4a33] text-white" : "bg-white text-foreground hover:bg-[#0f4a33] hover:text-white"}`}
    >
                  {on && playing ? <Pause size={14} fill="currentColor" aria-hidden /> : <Play size={16} fill="currentColor" aria-hidden className="translate-x-px" />}
                </button>
                <div
      className="flex h-9 min-w-0 flex-1 cursor-pointer items-center gap-[2px]"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        seek(c.id, Math.min(0.98, Math.max(0, (e.clientX - r.left) / r.width)));
      }}
      aria-hidden
    >
                  {shapes[n].map((h, i) => {
      const done = i / BARS < progress;
      return <span key={i} style={{ height: `${h}%` }} className={`min-w-0 flex-1 rounded-full transition-colors duration-150 ${done ? "bg-[#0f6b45]" : "bg-[#9fcfae]"}`} />;
    })}
                </div>
                <span className="w-10 shrink-0 text-right font-mono text-[12px] tabular-nums text-secondary">{on ? fmt(time) : fmt(m.duration)}</span>
              </div>

              <div className="mt-2 min-h-[2.6em] text-[max(0.75rem,calc(var(--u)*0.9))] leading-snug" aria-live="polite">
                {cue && <p key={cue.start}>
                    <span className={`mr-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${cue.who === "a" ? "text-[#0f6b45]" : "text-muted"}`}>{cue.who === "a" ? "Aurlynn" : "Caller"}</span>
                    <span className="text-foreground/85">{cue.text}</span>
                  </p>}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece1] px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#3d3a36]">
                  <Cat size={12} strokeWidth={1.8} aria-hidden className="text-[#8a6a43]" />
                  {industry}
                </span>
                <span className="inline-flex items-center rounded-full border border-border/70 bg-white/70 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#3d3a36] underline decoration-[#0f6b45]/40 underline-offset-[3px]">{topic}</span>
              </div>
            </li>;
  })}
      </ul>
    </section>;
}
export {
  VoiceUseCases
};
