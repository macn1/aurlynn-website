"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AudioLines, BookOpen, Briefcase, Car, CheckCircle2, Cloud, Home, Landmark, Plane, Plus, ShieldCheck, ShoppingBag } from "lucide-react";

const ICONS = {
  automotive: Car, "real-estate": Home, healthcare: Plus, education: BookOpen, bfsi: Landmark,
  insurance: ShieldCheck, "saas-technology": Cloud, "travel-hospitality": Plane, "retail-ecommerce": ShoppingBag, "professional-services": Briefcase
};

// One distinct, believable call per industry.
const CALLS = {
  automotive: {
    title: "Test drive enquiry", who: "R. Mehta", via: "Phone", accent: "#c9772f", tint: "#fdf0e3",
    ask: "I'm interested in the GT Coupe. Can I try it this weekend?",
    reply: "Of course. I have Saturday at 11:00. Shall I book it?",
    fields: [["Vehicle", "GT Coupe · Hybrid"], ["Budget", "$85k – $95k"], ["Lead", "High intent"], ["Test drive", "Sat · 11:00 AM"]],
    done: "Test drive booked · Sat 11:00"
  },
  "real-estate": {
    title: "Viewing request", who: "A. Rossi", via: "Phone", accent: "#2f8a86", tint: "#e6f3f1",
    ask: "Is the four-bedroom villa still available? I'd like to see it.",
    reply: "Yes, it is. I can offer a private viewing on Saturday at 4 PM.",
    fields: [["Property", "Villa · 4 bed"], ["Budget", "$1.2M – $1.4M"], ["Finance", "Pre-approved"], ["Viewing", "Sat · 4:00 PM"]],
    done: "Viewing confirmed · Sat 4 PM"
  },
  healthcare: {
    title: "Appointment request", who: "S. Patel", via: "Phone", accent: "#12a37a", tint: "#e3f5ee",
    ask: "I need a check-up with Dr. Lee next week, mornings if possible.",
    reply: "Dr. Lee has Tuesday at 9:30. Shall I book that for you?",
    fields: [["Service", "General check-up"], ["Clinician", "Dr. Lee"], ["Insurance", "Verified"], ["Slot", "Tue · 9:30 AM"]],
    done: "Booked · reminder scheduled"
  },
  education: {
    title: "Admissions enquiry", who: "M. Chen", via: "Phone", accent: "#3f6fa8", tint: "#e8eff8",
    ask: "What are the entry requirements for the MSc in Data Science?",
    reply: "I'll share the requirements and book you a counselling call.",
    fields: [["Programme", "MSc Data Science"], ["Intake", "September"], ["Status", "Application started"], ["Counselling", "Thu · 3:00 PM"]],
    done: "Counselling booked · Thu 3 PM"
  },
  bfsi: {
    title: "Loan enquiry", who: "D. Okafor", via: "Phone", accent: "#2f6f8f", tint: "#e5f0f5",
    ask: "I'd like to talk about a home loan.",
    reply: "Happy to help. I'll route you to our loans team. Does Tuesday at 3 work?",
    fields: [["Interest", "Home loan"], ["Routing", "Loans team"], ["Pre-check", "Done"], ["Callback", "Tue · 3:00 PM"]],
    done: "Advisor call booked · Tue 3 PM"
  },
  insurance: {
    title: "Policy enquiry", who: "L. Brandt", via: "Phone", accent: "#4a7f6a", tint: "#e6f1ec",
    ask: "When does my car insurance renew?",
    reply: "Your policy renews on 15 Dec. Would you like a renewal reminder?",
    fields: [["Policy", "Motor · Comprehensive"], ["Renewal", "15 Dec"], ["Reminder", "Scheduled"], ["Advisor", "Fri · 11:00 AM"]],
    done: "Renewal reminder sent"
  },
  "saas-technology": {
    title: "Demo request", who: "J. Park", via: "Phone", accent: "#6a5acd", tint: "#eeebfa",
    ask: "We'd like a demo for our support team.",
    reply: "Sure. How large is the team? I can book Wednesday at 2 PM.",
    fields: [["Use case", "Support"], ["Team size", "20 agents"], ["Stage", "Evaluating"], ["Demo", "Wed · 2:00 PM"]],
    done: "Demo booked · Wed 2 PM"
  },
  "travel-hospitality": {
    title: "Room booking", who: "E. Laurent", via: "Phone", accent: "#c0674a", tint: "#fbece7",
    ask: "Any rooms free on the 14th? Two adults, sea view if possible.",
    reply: "Yes. A sea-view double is free from the 14th to 16th. Shall I confirm?",
    fields: [["Dates", "14 – 16 Mar"], ["Room", "Double · Sea view"], ["Guests", "2 adults"], ["Rate", "Best available"]],
    done: "Reservation confirmed · 14–16"
  },
  "retail-ecommerce": {
    title: "Order support", who: "K. Silva", via: "Phone", accent: "#b8527a", tint: "#f9e8ef",
    ask: "Where's my order? It was meant to arrive yesterday.",
    reply: "Order #4821 shipped yesterday and arrives Thursday by noon.",
    fields: [["Order", "#4821 · Verified"], ["Carrier", "In transit"], ["Arrives", "Thu · by 12:00"], ["Outcome", "Resolved"]],
    done: "Resolved · tracking sent by SMS"
  },
  "professional-services": {
    title: "New client enquiry", who: "T. Nguyen", via: "Phone", accent: "#8a6a43", tint: "#f3ece1",
    ask: "I need help with a contract dispute with a supplier.",
    reply: "I'll connect you with our commercial team. Monday at 4 PM is open.",
    fields: [["Matter", "Contract dispute"], ["Routing", "Commercial team"], ["Conflict check", "Queued"], ["Consult", "Mon · 4:00 PM"]],
    done: "Consultation booked · Mon 4 PM"
  }
};

function Wave({ on, color }) {
  return <div className="flex h-6 flex-1 items-center gap-[3px]" aria-hidden>
      {Array.from({ length: 34 }, (_, i) => <span key={i} className="w-[3px] origin-center rounded-full" style={{ height: "100%", background: color, opacity: on ? 0.9 : 0.25, transform: "scaleY(0.2)", animation: on ? `lc-wave ${0.7 + (i % 5) * 0.13}s ease-in-out ${(i % 7) * -0.11}s infinite alternate` : "none" }} />)}
      <style>{"@keyframes lc-wave{from{transform:scaleY(.18)}to{transform:scaleY(1)}}"}</style>
    </div>;
}
function Typed({ text, run, speed = 22 }) {
  const [n, setN] = useState(run ? 0 : text.length);
  useEffect(() => {
    if (!run) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, run, speed]);
  return <>{text.slice(0, n)}</>;
}

// step: 0 customer speaking, 1 agent replying, 2 details captured, 3 booked
function LiveCard({ industry, animate = true }) {
  const c = CALLS[industry];
  const Icon = ICONS[industry];
  const [step, setStep] = useState(animate ? 0 : 3);
  const [cycle, setCycle] = useState(0);
  const [secs, setSecs] = useState(animate ? 0 : 14);
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setSecs((v) => (step >= 3 ? v : v + 1)), 1000);
    return () => clearInterval(id);
  }, [animate, step]);
  useEffect(() => {
    if (!animate) return;
    const t = [setTimeout(() => setStep(1), 2600), setTimeout(() => setStep(2), 5400), setTimeout(() => setStep(3), 7600), setTimeout(() => {
      setStep(0);
      setSecs(0);
      setCycle((v) => v + 1);
    }, 12500)];
    return () => t.forEach(clearTimeout);
  }, [animate, cycle]);
  return <div key={cycle} className="w-full rounded-2xl border border-white/70 bg-white/92 p-4 shadow-[0_30px_60px_-24px_rgba(40,25,10,0.55)] backdrop-blur-md" style={{ "--a": c.accent }}>
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-8 items-center justify-center rounded-lg text-white" style={{ background: c.accent }}>
          <Icon size={16} strokeWidth={1.7} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold leading-tight text-[#1c1814]">{c.title}</p>
          <p className="truncate text-[12px] leading-tight text-[#6a635a]">{c.who} · {c.via}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdecec] px-2 py-1 text-[11px] font-medium tabular-nums text-[#c23a3a]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#e04848]" />
          {step >= 3 ? "Call ended" : `Live · 0:${String(secs).padStart(2, "0")}`}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-[#f6f2ec] px-3 py-2">
        <AudioLines size={15} aria-hidden style={{ color: c.accent }} />
        <Wave on={step < 3} color={step === 1 ? c.accent : "#8a8278"} />
        <span className="text-[11px] font-medium text-[#6a635a]">{step >= 3 ? "Finished" : step === 1 ? "Aurlynn speaking" : step === 2 ? "Updating records" : "Caller speaking"}</span>
      </div>

      <div className="mt-2.5 space-y-2">
        <p className="text-[10.5px] uppercase tracking-wide text-[#8a8278]">Live transcript</p>
        <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-[#eee8df] px-3 py-2 text-[13px] leading-snug text-[#1c1814]">
          <Typed text={c.ask} run={animate} />
        </div>
        {step >= 1 && <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="w-fit max-w-[92%] rounded-2xl rounded-bl-md px-3 py-2 text-[13px] leading-snug text-[#1c1814]" style={{ background: c.tint }}>
            <Typed text={c.reply} run={animate} speed={18} />
          </motion.div>}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {c.fields.map(([k, v], i) => <div key={k} className="rounded-lg bg-[#f6f2ec] px-2.5 py-1.5">
            <p className="text-[10.5px] uppercase tracking-wide text-[#8a8278]">{k}</p>
            <p className="truncate text-[12.5px] font-medium text-[#1c1814]" style={{ opacity: step >= 2 || i < 1 ? 1 : 0.18, transition: "opacity .5s" }}>{step >= 2 || i < 1 ? v : "···"}</p>
          </div>)}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-[12.5px] font-medium transition-colors duration-500" style={{ background: step >= 3 ? c.accent : "#efe9e0", color: step >= 3 ? "#fff" : "#8a8278" }}>
        <CheckCircle2 size={15} aria-hidden />
        {step >= 3 ? c.done : "Capturing details…"}
      </div>
    </div>;
}
export {
  LiveCard
};
