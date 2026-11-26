"use client";
import { Link } from "@/components/ui/Link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BarChart3, BookOpen, Briefcase, Car, Cloud, Home, Landmark, Plane, Plus, ShieldCheck, ShoppingBag, Users, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useReveal } from "@/components/animations/useReveal";
import { industries } from "./industries";
import { LiveCard } from "./LiveCard";
const ICONS = {
  automotive: Car,
  "real-estate": Home,
  healthcare: Plus,
  education: BookOpen,
  bfsi: Landmark,
  insurance: ShieldCheck,
  "saas-technology": Cloud,
  "travel-hospitality": Plane,
  "retail-ecommerce": ShoppingBag,
  "professional-services": Briefcase
};
const CHIPS = {
  automotive: ["Faster response", "More test drives", "Warmer leads"],
  "real-estate": ["Faster response", "Better-qualified visits", "Steady follow-up"],
  healthcare: ["Easier scheduling", "Fewer routine calls", "Timely reminders"],
  education: ["Quicker answers", "More counselling slots", "Steady follow-up"],
  bfsi: ["Faster response", "Prepared advisors", "Consistent follow-up"],
  insurance: ["Faster support", "Higher renewals", "Better conversions"],
  "saas-technology": ["Faster demos", "Qualified leads", "Trial follow-up"],
  "travel-hospitality": ["24/7 coverage", "Faster confirmations", "Guest follow-up"],
  "retail-ecommerce": ["Faster answers", "Lighter support load", "Feedback captured"],
  "professional-services": ["Fewer missed calls", "Better consultations", "Steady follow-up"]
};
const CHIP_ICONS = [Zap, Users, BarChart3];
function IndustryShowcase() {
  const root = useRef(null);
  const [index, setIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const reduced = useReducedMotion();
  useReveal(root);
  useEffect(() => {
    if (index === sceneIndex) return;
    setFading(true);
    const t = setTimeout(() => {
      setSceneIndex(index);
      setFading(false);
    }, 450);
    return () => clearTimeout(t);
  }, [index, sceneIndex]);
  const go = useCallback((n) => setIndex((n + industries.length) % industries.length), []);
  const current = industries[index];
  const scene = industries[sceneIndex];
  const CurrentIcon = ICONS[current.id];
  return <section ref={root} id="industries" aria-labelledby="industries-heading" className="section-x bg-background py-[clamp(2.5rem,5vw,5rem)]">
      <div className="relative overflow-hidden rounded-[28px] border border-border/70 bg-[#fbf6ee] shadow-[0_30px_80px_-40px_rgba(60,40,20,0.35)]">
        {
    /* photographic scene, fading into the cream page on the left */
  }
        <div
    aria-hidden
    className="pointer-events-none absolute inset-y-0 -right-[6%] w-[66%] [mask-image:linear-gradient(to_right,transparent_14%,black_66%)] max-md:inset-x-0 max-md:top-[44%] max-md:w-full max-md:[mask-image:linear-gradient(to_bottom,transparent,black_30%)]"
  >
          <div className={`absolute inset-0 transition-[opacity,transform,filter] duration-500 ease-out ${fading ? "scale-[1.03] opacity-0 blur-[6px]" : "scale-100 opacity-100 blur-0"}`}>
            <img src={`/industries/${scene.id}.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" className="absolute inset-y-0 right-0 h-full w-auto max-w-none object-cover" />
          </div>
        </div>

        {
    /* live call card, unique per industry */
  }
        <div className="pointer-events-none absolute bottom-[calc(var(--u)*2.4)] right-[calc(var(--u)*2.4)] z-10 w-[min(21rem,86%)] max-md:bottom-4 max-md:right-4 md:w-[clamp(18rem,25vw,23rem)]">
          <AnimatePresence mode="wait">
            <motion.div key={scene.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
              <LiveCard industry={scene.id} animate={!reduced} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative grid md:grid-cols-[minmax(0,23fr)_minmax(0,77fr)]">
          {
    /* selector */
  }
          <div className="border-b border-border/60 bg-white/55 p-[calc(var(--u)*2)] backdrop-blur-sm md:border-b-0 md:border-r md:py-[calc(var(--u)*3)]">
            <p data-reveal className="eyebrow-sm mb-[calc(var(--u)*2)]">Industry solutions</p>
            <div role="tablist" aria-label="Industries" aria-orientation="vertical" data-reveal className="flex gap-1 overflow-x-auto md:flex-col md:gap-0.5 md:overflow-visible">
              {industries.map((ind, i) => {
    const Icon = ICONS[ind.id];
    const on = i === index;
    return <button
      key={ind.id}
      type="button"
      role="tab"
      aria-selected={on}
      id={`tab-${ind.id}`}
      aria-controls="industry-panel"
      onClick={() => setIndex(i)}
      className={`relative flex min-h-[max(40px,calc(var(--u)*3.4))] shrink-0 items-center gap-[calc(var(--u)*1.3)] rounded-full px-[calc(var(--u)*1.5)] py-1.5 text-left text-[max(0.8125rem,calc(var(--u)*1.15))] leading-tight transition-colors duration-300 ${on ? "text-white" : "text-[#3d3a36] hover:text-foreground"}`}
    >
                    {on && <motion.span
      layoutId="industry-pill"
      className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_8px_22px_-8px_rgba(17,17,17,0.7)]"
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
    />}
                    <Icon size={17} strokeWidth={1.5} aria-hidden className="relative shrink-0" />
                    <span className="relative">{ind.label}</span>
                  </button>;
  })}
            </div>
          </div>

          {
    /* heading + panel */
  }
          <div className="relative min-h-[calc(var(--u)*42)] p-[calc(var(--u)*2)] md:p-[calc(var(--u)*3.4)] max-md:min-h-[620px]">
            <div className="flex items-start justify-between gap-4">
              <h2 id="industries-heading" data-reveal className="display-section text-[max(1.7rem,calc(var(--u)*3.05))] leading-[1.02]">
                Built for real
                <br />
                <span className="relative inline-block text-[#111111]">
                  business conversations.
                  <svg aria-hidden viewBox="0 0 400 14" preserveAspectRatio="none" className="absolute -bottom-2 left-[8%] h-2.5 w-[84%] text-[#a09b95]">
                    <path d="M2 9 C 90 2, 210 2, 398 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
              <div data-reveal className="relative z-10 flex gap-2.5">
                {[
    { label: "Previous industry", icon: ArrowLeft, to: index - 1 },
    { label: "Next industry", icon: ArrowRight, to: index + 1 }
  ].map(({ label, icon: Icon, to }) => <button
    key={label}
    type="button"
    aria-label={label}
    onClick={() => go(to)}
    className="inline-flex size-[max(36px,calc(var(--u)*2.9))] items-center justify-center rounded-full bg-white shadow-[0_6px_20px_-8px_rgba(40,30,20,0.4)] transition-transform duration-200 hover:scale-105"
  >
                    <Icon size={15} aria-hidden />
                  </button>)}
              </div>
            </div>

            <div id="industry-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="relative z-10 mt-[calc(var(--u)*3.4)] max-w-[calc(var(--u)*38)]">
              <div className="flex items-center gap-[calc(var(--u)*1.4)]">
                <span className="inline-flex size-[calc(var(--u)*3.2)] min-h-10 min-w-10 items-center justify-center rounded-xl bg-[#efeae4] text-[#111111]">
                  <CurrentIcon size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="eyebrow-sm text-[max(0.58rem,calc(var(--u)*0.7))] text-secondary">{current.label}</p>
              </div>
              <AnimatePresence mode="wait">
                <motion.h3
    key={current.id}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
    className="font-display mt-[calc(var(--u)*1.4)] text-[max(1.35rem,calc(var(--u)*2.2))] font-normal leading-[1.14] tracking-[-0.01em]"
  >
                  {current.headline[0]}
                  <br className="hidden sm:block" /> {current.headline[1]}
                </motion.h3>
              </AnimatePresence>
              <div className="mt-[calc(var(--u)*2.2)] flex flex-wrap gap-2.5">
                {CHIPS[current.id].map((label, i) => {
    const Icon = CHIP_ICONS[i];
    return <span key={label} className="inline-flex items-center gap-2 rounded-xl bg-white/85 px-3.5 py-2.5 text-[max(0.75rem,calc(var(--u)*1.05))] shadow-[0_6px_18px_-10px_rgba(40,30,20,0.35)]">
                      <Icon size={15} strokeWidth={1.6} aria-hidden />
                      {label}
                    </span>;
  })}
              </div>
              <Link
    href={current.href}
    className="group mt-[calc(var(--u)*2.6)] inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[max(0.8rem,calc(var(--u)*1.1))] text-white shadow-[0_14px_30px_-12px_rgba(17,17,17,0.7)] transition-transform hover:-translate-y-0.5"
  >
                Explore {current.label}
                <ArrowRight size={15} aria-hidden className="transition-transform duration-250 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>;
}
export {
  IndustryShowcase
};
