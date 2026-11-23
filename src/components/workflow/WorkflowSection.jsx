"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, AudioLines, ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { Link } from "@/components/ui/Link";
import { lazyClient } from "@/lib/lazy";
import { getTier, useTier } from "@/lib/quality";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";

const loadScene = () => import("./CallScene3D");
const CallScene3D = lazyClient(loadScene);

const STEPS = [
  {
    title: "Customer calls by phone, web or app",
    text: "Aurlynn picks up instantly, any hour, through your phone line, website or mobile app.",
    agent: "Listening...",
    say: ["Can I book a table", "for Friday at 7 PM?"]
  },
  {
    title: "Speech streams live to the agent",
    text: "Voice travels over a low-latency network, so conversations flow with no awkward pauses.",
    agent: "Understanding...",
    say: ["Got it: a table for", "Friday at 7 PM"]
  },
  {
    title: "Agent understands and takes action",
    text: "It identifies intent, then books, updates records or follows up across your business systems.",
    agent: "Taking action...",
    say: ["Checking tables for", "Friday at 7 PM..."]
  },
  {
    title: "Agent responds, or hands off to a human",
    text: "A natural voice reply goes back to the caller, or a teammate joins with full context.",
    agent: "Responding...",
    say: ["You're booked for", "Friday at 7 PM!"]
  }
];
const N = STEPS.length;
const AUTOPLAY_MS = 5000;
const RM = "(prefers-reduced-motion: reduce)";
const noop = () => () => {};
const pad = (n) => String(n).padStart(2, "0");

function useEnv() {
  const tier = useTier();
  const reduced = useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(RM);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM).matches,
    () => false
  );
  const low = useSyncExternalStore(noop, () => getTier() === "low", () => false);
  return { tier, reduced, enable3D: !reduced && !low };
}

/** The Aurlynn "A" mark (same outline as the 3D logo). */
function AMark({ className }) {
  return (
    <svg viewBox="-0.66 -0.46 1.32 0.92" className={className} aria-hidden>
      <g transform="scale(1,-1)" fill="currentColor" fillRule="evenodd">
        <path d="M0 .42 L.429 -.12 L0 .07 L-.429 -.12Z" />
        <path d="M-.62 -.36 L.62 -.36 L.493 -.2 L0 -.02 L-.493 -.2Z M-.3 -.3 L0 -.12 L.3 -.3Z" />
      </g>
    </svg>
  );
}

/* ---------- DOM layer, positioned on the 1350x746 reference stage (%, cqw) ---------- */
function AgentPanel({ active }) {
  return (
    <div className="absolute left-[73.6%] top-[14.2%] h-[50.5%] w-[23.2%]" style={{ perspective: "60cqw" }}>
      <div
        className="relative h-full w-full rounded-[2.3cqw] p-[1.4cqw] backdrop-blur-[6px]"
        style={{
          transform: "rotateY(-14deg) rotateZ(3.6deg) rotateX(2deg)",
          transformOrigin: "40% 50%",
          background:
            "linear-gradient(160deg, rgba(118,92,82,.58) 0%, rgba(92,70,62,.62) 50%, rgba(120,84,62,.55) 100%)",
          border: "1px solid rgba(255,214,170,.55)",
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,.08), inset -0.4cqw -0.4cqw 1.6cqw rgba(255,150,60,.55), 0.3cqw 0.4cqw 2.4cqw rgba(255,140,50,.55), 0 2cqw 4cqw -1.5cqw rgba(70,35,15,.45)"
        }}
      >
        <div className="flex items-center gap-[1cqw] px-[0.6cqw] pb-[1.2cqw] pt-[0.6cqw] text-[1.55cqw] font-medium text-white">
          <AMark className="h-[2.3cqw] w-auto text-[#fff3e6] drop-shadow-[0_0_0.6cqw_rgba(255,160,80,.8)]" />
          <span className="font-[family-name:var(--font-inter)] tracking-[-0.01em]">Aurlynn Agent</span>
        </div>
        <ul>
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.agent}
                className="relative flex items-center gap-[1cqw] rounded-[1.1cqw] px-[1cqw] py-[1.15cqw] text-[1.5cqw] font-[family-name:var(--font-inter)] transition-[background,color,box-shadow] duration-500"
                style={{
                  background: on ? "linear-gradient(90deg, rgba(214,140,72,.75), rgba(190,120,64,.55))" : "transparent",
                  color: on ? "#ffe2bf" : "rgba(255,255,255,.9)",
                  boxShadow: on ? "inset 0 0 0 1px rgba(255,205,150,.35), 0 0 1.6cqw rgba(255,150,60,.35)" : "none"
                }}
              >
                {on ? (
                  <LoaderCircle
                    aria-hidden
                    className="size-[1.9cqw] shrink-0 animate-spin text-[#ffd09a]"
                    style={{ animationDuration: "2.2s" }}
                  />
                ) : (
                  <span aria-hidden className="size-[1.75cqw] shrink-0 rounded-full border-[0.12cqw] border-white/85" />
                )}
                {s.agent}
                {i < N - 1 && !on && i + 1 !== active && (
                  <span aria-hidden className="absolute inset-x-[1cqw] -bottom-px h-px bg-white/12" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Bubble({ step }) {
  return (
    <div className="absolute left-[27.7%] top-[19%] w-[19.5%]">
      <div
        className="relative rounded-[1.9cqw] px-[1.7cqw] py-[1.4cqw] text-[1.5cqw] leading-[1.55] text-white backdrop-blur-[6px]"
        style={{
          background: "linear-gradient(165deg, rgba(186,140,120,.62), rgba(160,116,98,.55))",
          border: "1px solid rgba(255,220,180,.6)",
          boxShadow: "0 0 1.4cqw rgba(255,170,90,.45), inset 0 0 1cqw rgba(255,190,120,.25)"
        }}
      >
        {/* tail */}
        <svg
          aria-hidden
          viewBox="0 0 40 30"
          className="absolute -bottom-[2.1cqw] left-[2.6cqw] h-[2.3cqw] w-[3cqw]"
          style={{ filter: "drop-shadow(0 0 0.4cqw rgba(255,170,90,.5))" }}
        >
          <path d="M2 0 L30 0 L6 28 Z" fill="rgba(165,120,102,.6)" stroke="rgba(255,220,180,.6)" strokeWidth="1.2" />
          <rect x="0" y="-2" width="34" height="3" fill="rgba(170,124,106,1)" opacity=".0" />
        </svg>
        <div key={step} className="flex gap-[1cqw] animate-[hiw-fade_.55s_ease-out]">
          <div className="flex flex-col items-center gap-[0.55cqw] pt-[0.2cqw] text-[#ffc78a]">
            <LoaderCircle aria-hidden className="size-[1.7cqw] animate-spin" style={{ animationDuration: "3s" }} />
            <AudioLines aria-hidden className="size-[1.7cqw]" />
          </div>
          <p className="whitespace-nowrap tracking-[-0.005em]">
            {STEPS[step].say[0]}
            <br />
            {STEPS[step].say[1]}
          </p>
        </div>
      </div>
    </div>
  );
}

function Controls({ step, go }) {
  const btn =
    "grid size-[4cqw] min-h-9 min-w-9 place-items-center rounded-full border border-black/[.06] bg-white/75 text-[#1a1714] shadow-[0_0.6cqw_1.6cqw_-0.6cqw_rgba(90,45,15,.3)] backdrop-blur transition hover:bg-white";
  return (
    <>
      <button type="button" aria-label="Previous step" onClick={() => go(step - 1)} className={`absolute bottom-[4.6%] left-[28.5%] ${btn}`}>
        <ChevronLeft aria-hidden className="size-[1.9cqw] min-h-4 min-w-4" />
      </button>
      <div className="absolute bottom-[7.6%] left-[38.7%] flex items-center gap-[0.55cqw]" role="tablist" aria-label="Process steps">
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === step}
            aria-label={`Step ${i + 1}: ${s.title}`}
            onClick={() => go(i)}
            className="h-[0.85cqw] min-h-1.5 w-[2.4cqw] rounded-full transition-colors duration-500"
            style={{ background: i === step ? "#e09a35" : "rgba(120,100,90,.18)" }}
          />
        ))}
        <span aria-hidden className="ml-[2cqw] size-[0.3cqw] rounded-full bg-black/15" />
      </div>
      <span className="absolute bottom-[6.6%] left-[56%] font-[family-name:var(--font-inter)] text-[1.55cqw] tracking-[0.06em] text-[#3a332d]">
        {pad(step + 1)} <span className="mx-[0.3cqw] text-black/40">/</span> {pad(N)}
      </span>
      <button type="button" aria-label="Next step" onClick={() => go(step + 1)} className={`absolute bottom-[4.6%] left-[68%] ${btn}`}>
        <ChevronRight aria-hidden className="size-[1.9cqw] min-h-4 min-w-4" />
      </button>
    </>
  );
}

/** CSS stand-in for the WebGL props on low-power devices / reduced motion. */
function StaticProps() {
  return (
    <div aria-hidden className="absolute left-[50.6%] top-[19.5%] w-[14.4%]">
      <div
        className="grid aspect-square place-items-center rounded-full"
        style={{
          background: "radial-gradient(circle at 32% 26%, rgba(255,255,255,.9), rgba(255,240,226,.18) 42%, rgba(255,190,130,.35) 100%)",
          boxShadow: "0 0 3cqw rgba(255,160,80,.45), inset 0 0 1.5cqw rgba(255,255,255,.7)"
        }}
      >
        <AMark className="w-[55%] text-[#ffefe0] drop-shadow-[0_0_1cqw_rgba(255,130,40,.95)]" />
      </div>
    </div>
  );
}

function WorkflowSection() {
  const root = useRef(null);
  const stRef = useRef(null);
  const stepRef = useRef(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const [scrollDriven, setScrollDriven] = useState(false);
  const [paused, setPaused] = useState(false);
  const { tier, reduced, enable3D } = useEnv();

  const show = useCallback((i) => {
    if (i === stepRef.current) return;
    stepRef.current = i;
    setStep(i);
  }, []);

  const go = useCallback(
    (i) => {
      const st = stRef.current;
      if (st) {
        // scroll-driven: move the page to that step's slice of the pinned range
        if (i >= N) return window.scrollTo({ top: st.end + 2, behavior: "smooth" });
        const n = Math.max(0, i);
        show(n);
        window.scrollTo({ top: st.start + ((n + 0.5) / N) * (st.end - st.start), behavior: "smooth" });
        return;
      }
      show((i + N) % N);
    },
    [show]
  );

  // Pin the section and map scroll progress to the active step (tablet/desktop).
  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: () => (el.offsetHeight < window.innerHeight ? "center center" : "top top"),
        end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => show(Math.min(N - 1, Math.floor(self.progress * N)))
      });
      stRef.current = st;
      setScrollDriven(true);
      return () => {
        stRef.current = null;
        setScrollDriven(false);
        st.kill();
      };
    });
    return () => mm.revert();
  }, [reduced, show]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    // Mount the WebGL canvas only when the section is about to scroll into view,
    // so it never competes with the first paint of the page.
    const near = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), near.disconnect()), {
      rootMargin: "900px 0px"
    });
    near.observe(el);
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  // While idle, download the 3D chunk + model so the canvas starts instantly.
  useEffect(() => {
    if (!enable3D) return;
    const warm = () => loadScene().then((m) => m.prefetchCallScene?.());
    const ric = window.requestIdleCallback ?? ((f) => setTimeout(f, 1500));
    const id = ric(warm, { timeout: 4000 });
    return () => (window.cancelIdleCallback ?? clearTimeout)(id);
  }, [enable3D]);

  // Phones (no pin): gentle autoplay while in view.
  useEffect(() => {
    if (scrollDriven || reduced || paused || !visible) return;
    const id = setInterval(() => show((stepRef.current + 1) % N), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [scrollDriven, reduced, paused, visible, show]);

  return (
    <section
      ref={root}
      id="how-it-works"
      aria-labelledby="how-heading"
      className="section-x relative bg-background py-[clamp(1.5rem,3vw,3rem)]"
    >
      <div
        className="relative overflow-hidden rounded-[24px] border border-[#0a0a0b]/[.06] bg-[#fdf6f3] shadow-[0_1px_0_rgba(10,10,11,.03),0_30px_70px_-34px_rgba(120,70,40,.3)] [container-type:inline-size]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="flex flex-col min-[1440px]:block min-[1440px]:h-[40.5cqw] min-[1440px]:min-h-[500px]">
          {/* Left: copy */}
          <div className="relative z-20 flex flex-col p-6 sm:p-9 min-[1440px]:absolute min-[1440px]:inset-y-0 min-[1440px]:left-0 min-[1440px]:w-[33%] min-[1440px]:min-w-[380px] min-[1440px]:p-[2.2cqw]">
            <p className="font-[family-name:var(--font-inter)] text-[12px] font-medium uppercase tracking-[0.16em] text-[#1d1a17] min-[1440px]:text-[max(12px,0.9cqw)]">
              The process
            </p>
            <h2
              id="how-heading"
              className="mt-2 font-[family-name:var(--font-inter)] text-[36px] font-bold leading-[1.05] tracking-[-0.03em] text-[#141210] sm:text-[44px] min-[1440px]:mt-[0.5cqw] min-[1440px]:text-[max(34px,2.6cqw)]"
            >
              <span className="text-[#9a643c]">How</span> it works
            </h2>

            <ol className="relative mt-8 max-w-[460px] font-[family-name:var(--font-inter)] min-[1440px]:mt-[1.8cqw]">
              {STEPS.map((s, i) => {
                const on = i === step;
                return (
                  <li key={s.title} className="relative pb-6 pl-[60px] last:pb-0 min-[1440px]:pb-[1.25cqw]">
                    {i < N - 1 && (
                      <span aria-hidden className="absolute left-[18px] top-[40px] h-[calc(100%-36px)] w-px bg-[#0a0a0b]/12">
                        <span
                          className="block h-full w-full origin-top bg-[#b67a4c] transition-transform duration-700"
                          style={{ transform: `scaleY(${i < step || on ? 1 : 0})` }}
                        />
                      </span>
                    )}
                    <span
                      aria-hidden
                      className={`absolute left-0 top-0 grid size-[38px] place-items-center rounded-full border text-[15px] transition-all duration-500 ${
                        on
                          ? "border-transparent bg-[linear-gradient(160deg,#b9814f,#8f5a33)] text-white shadow-[0_6px_16px_-6px_rgba(150,90,45,.7)]"
                          : "border-[#0a0a0b]/14 bg-white/80 text-[#5b554f]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <button type="button" aria-current={on ? "step" : undefined} onClick={() => go(i)} className="block pt-[7px] text-left">
                      <span
                        className={`block text-[17px] leading-snug tracking-[-0.01em] transition-colors duration-500 min-[1440px]:text-[max(15px,1.05cqw)] ${
                          on ? "font-semibold text-[#141210]" : "font-normal text-[#1d1a17]"
                        }`}
                      >
                        {s.title}
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden pt-2 text-[14px] leading-[1.75] text-[#3d3833] min-[1440px]:text-[max(12.5px,0.8cqw)]">
                        {s.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap gap-2.5 font-[family-name:var(--font-inter)] min-[1440px]:mt-auto min-[1440px]:pt-[1.2cqw]">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#0a0a0b]/[.08] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#141210] shadow-[0_6px_18px_-10px_rgba(80,40,10,.3)] transition hover:-translate-y-px"
              >
                See the full flow
                <ArrowUpRight aria-hidden size={15} />
              </Link>
              <Link
                href="/request-demo"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#121110] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] transition hover:-translate-y-px"
              >
                Request a demo
                <ArrowUpRight aria-hidden size={15} />
              </Link>
            </div>
          </div>

          {/* Right: scene on the 1350x746 reference stage */}
          <div className="relative h-[clamp(290px,38.5vw,520px)] overflow-hidden sm:h-[calc((100vw-2*clamp(1.25rem,5.8vw,7.5rem))*0.5526)] min-[1440px]:absolute min-[1440px]:right-0 min-[1440px]:top-0 min-[1440px]:!h-full min-[1440px]:w-[73.4%] min-[1440px]:overflow-visible">
            <div className="absolute left-[calc(50%-312px)] top-0 aspect-[1350/746] h-full min-w-[520px] [container-type:inline-size] sm:left-0 sm:min-w-0 min-[1440px]:left-auto min-[1440px]:right-0">
              {/* photographic plate: woman, wall and marble table */}
              <div aria-hidden className="absolute inset-0 overflow-hidden min-[1440px]:overflow-visible">
                <img
                  src="/howitworks/scene.webp"
                  alt=""
                  width={1945}
                  height={809}
                  draggable={false}
                  className="pointer-events-none absolute left-[-30.6%] top-[-1.8%] w-[133.4%] max-w-none select-none"
                  style={{
                    maskImage: "linear-gradient(90deg, transparent 20%, #000 29%)",
                    WebkitMaskImage: "linear-gradient(90deg, transparent 20%, #000 29%)"
                  }}
                />
                <div
                  className="absolute inset-y-0 -left-[32%] right-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(253,246,243,1) 0%, rgba(253,246,243,.6) 6%, rgba(253,246,243,.35) 14%, rgba(253,246,243,0) 30%), radial-gradient(ellipse 40% 45% at 58% 55%, rgba(255,190,130,.22), transparent 70%)"
                  }}
                />
              </div>

              {enable3D ? (
                near && (
                  <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
                    <CallScene3D
                      step={stepRef}
                      running={visible}
                      onReady={onReady}
                      dpr={tier === "high" ? 1.75 : tier === "medium" ? 1.5 : 1}
                    />
                  </div>
                )
              ) : (
                <StaticProps />
              )}
              {enable3D && !ready && <StaticProps />}

              <Bubble step={step} />
              <AgentPanel active={step} />
              <Controls step={step} go={go} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { WorkflowSection };
