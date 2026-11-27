"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, PhoneCall, Play } from "lucide-react";
import { recordingsFor } from "./recordings";

const BARS = 26;
/* a fixed, speech-like waveform shape for each card */
function shape(seed) {
  return Array.from({ length: BARS }, (_, i) => {
    const v = Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.37 + seed * 2.1));
    return Math.round(18 + 82 * v * (0.45 + 0.55 * Math.sin(i / (BARS - 1) * Math.PI)));
  });
}
const fmt = (s) => Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "–:––";

/* One shared player: only one recording plays at a time, and changing industry stops it. */
function usePlayer(industry) {
  const audio = useRef(null);
  const [active, setActive] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(NaN);
  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    audio.current = a;
    const events = {
      timeupdate: () => setTime(a.currentTime),
      durationchange: () => setLength(a.duration),
      play: () => setPlaying(true),
      pause: () => setPlaying(false),
      ended: () => {
        setActive(null);
        setTime(0);
      }
    };
    Object.entries(events).forEach(([name, fn]) => a.addEventListener(name, fn));
    return () => {
      Object.entries(events).forEach(([name, fn]) => a.removeEventListener(name, fn));
      a.pause();
      a.removeAttribute("src");
    };
  }, []);
  // clear the selection as soon as the industry changes, and silence the clip
  const [shown, setShown] = useState(industry);
  if (shown !== industry) {
    setShown(industry);
    setActive(null);
    setTime(0);
  }
  useEffect(() => {
    audio.current?.pause();
  }, [industry]);
  const load = (rec) => {
    const a = audio.current;
    a.pause();
    a.src = rec.audio;
    setActive(rec.id);
    setTime(0);
    setLength(rec.duration ?? NaN);
  };
  const start = () => audio.current.play().catch(() => setActive(null));
  const toggle = (rec) => {
    const a = audio.current;
    if (!a) return;
    if (active !== rec.id) load(rec);
    else if (!a.paused) return a.pause();
    start();
  };
  const seek = (rec, ratio) => {
    const a = audio.current;
    if (!a) return;
    if (active !== rec.id) load(rec);
    const total = rec.duration ?? a.duration;
    if (Number.isFinite(total)) a.currentTime = ratio * total;
    start();
  };
  return { active, playing, time, length, toggle, seek };
}

function RecordingCard({ rec, index, player }) {
  const on = player.active === rec.id;
  const sounding = on && player.playing;
  const total = rec.duration ?? (on ? player.length : NaN);
  const progress = on && total ? Math.min(1, player.time / total) : 0;
  const Icon = rec.icon;
  return <motion.li
    initial={{ opacity: 0, y: 34, rotateX: -28, scale: 0.94 }}
    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
    transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.07 * index }}
    style={{ transformPerspective: 700 }}
    className="dock-item"
  >
      <article className="dock-card" data-on={on} data-sounding={sounding}>
        <div className="flex items-start gap-2.5">
          <span className="dock-card-icon">
            <Icon size={17} strokeWidth={1.6} aria-hidden />
          </span>
          <div className="min-w-0">
            <h4 className="truncate text-[max(0.8rem,calc(var(--u)*0.95))] font-semibold leading-tight tracking-[-0.01em]">{rec.title}</h4>
            <p title={rec.body} className="mt-1 truncate text-[max(0.7rem,calc(var(--u)*0.76))] text-secondary">{rec.body}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2.5">
          <button type="button" onClick={() => player.toggle(rec)} aria-label={`${sounding ? "Pause" : "Play"} sample call: ${rec.title}`} aria-pressed={sounding} className="dock-play">
            {sounding ? <Pause size={13} fill="currentColor" aria-hidden /> : <Play size={14} fill="currentColor" aria-hidden className="translate-x-px" />}
          </button>
          <div
    aria-hidden
    className="dock-wave"
    onClick={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      player.seek(rec, Math.min(0.98, Math.max(0, (e.clientX - r.left) / r.width)));
    }}
  >
            {shape(index * 1.7 + rec.id.length).map((h, i) => <span key={i} data-done={i / BARS < progress} style={{ height: `${h}%`, animationDelay: `${(i % 9) * -0.09}s` }} />)}
          </div>
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-secondary">{fmt(on ? player.time : total)}</span>
        </div>
        <span className="dock-tag">{rec.tag}</span>
      </article>
    </motion.li>;
}

function CallDock({ industry, label }) {
  const list = recordingsFor(industry);
  const player = usePlayer(industry);
  const track = useRef(null);
  const [all, setAll] = useState(false);
  const [pages, setPages] = useState({ count: 1, current: 0 });
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const count = max > 4 ? Math.ceil(el.scrollWidth / el.clientWidth - 0.02) : 1;
    const current = count > 1 ? Math.round(el.scrollLeft / max * (count - 1)) : 0;
    setPages((p) => p.count === count && p.current === current ? p : { count, current });
  }, []);
  // each industry's list is a new element, so observe whichever one is mounted
  const attach = useCallback((el) => {
    if (!el) return;
    track.current = el;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [measure]);
  const goTo = (page) => {
    const el = track.current;
    el.scrollTo({ left: page / (pages.count - 1) * (el.scrollWidth - el.clientWidth), behavior: "smooth" });
  };
  const current = list.find((r) => r.id === player.active);
  const cue = current?.cues && [...current.cues].reverse().find((q) => player.time >= q.start - 0.05);
  return <div className="call-dock" data-playing={player.playing}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span aria-hidden className="dock-phone">
          <PhoneCall size={20} strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-display text-[max(1.15rem,calc(var(--u)*1.6))] font-medium tracking-[-0.015em]">Call Recordings</h3>
            <span className="dock-count">
              <span aria-hidden />
              {list.length} for {label}
            </span>
          </div>
          {/* the subtitle becomes a live transcript while a call plays */}
          <div className="mt-0.5 min-h-[2.8em] text-[max(0.78rem,calc(var(--u)*0.95))] leading-snug text-secondary" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={cue ? `${current.id}-${cue.start}` : "idle"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                {cue ? <>
                    <span className={`mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${cue.who === "a" ? "text-[#b4611a]" : "text-muted"}`}>{cue.who === "a" ? "Aurlynn" : "Caller"}</span>
                    <span className="text-foreground">{cue.text}</span>
                  </> : "Hear it live. Press play to listen to real call flows."}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        {(all || pages.count > 1) && <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className="dock-all group">
            {all ? "Show fewer" : "View all recordings"}
            <ArrowRight size={15} aria-hidden className={`transition-transform duration-300 ${all ? "-rotate-90" : "group-hover:translate-x-0.5"}`} />
          </button>}
      </div>

      <ul key={industry} ref={attach} onScroll={measure} className="dock-track" data-all={all} aria-label={`${label} call recordings`}>
        {list.map((rec, i) => <RecordingCard key={rec.id} rec={rec} index={i} player={player} />)}
      </ul>

      {!all && pages.count > 1 && <div className="mt-2 flex justify-center gap-1.5">
          {Array.from({ length: pages.count }, (_, i) => <button key={i} type="button" aria-label={`Recordings page ${i + 1}`} aria-current={i === pages.current} onClick={() => goTo(i)} className="dock-dot" />)}
        </div>}
    </div>;
}
export {
  CallDock
};
