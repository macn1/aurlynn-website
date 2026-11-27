"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleCheck, Code2, LayoutGrid, Plus, Repeat, ShieldCheck, Zap } from "lucide-react";
import { siGooglecalendar, siHubspot, siZoho } from "simple-icons";
import { Link } from "@/components/ui/Link";
import { gsap } from "@/lib/animation/gsap";

function SimpleMark({ icon, viewBox = "0 0 24 24", className }) {
  return <svg viewBox={viewBox} aria-hidden fill={`#${icon.hex}`} className={className}>
      <path d={icon.path} />
    </svg>;
}
function SalesforceMark() {
  return <svg viewBox="0 0 48 34" aria-hidden >
      <path
    fill="#00A1E0"
    d="M20 4c3 0 5.5 1.6 6.8 4 1.2-.6 2.400-1 3.900-1 5 0 9.100 4.100 9.100 9.100s-4.100 9.100-9.100 9.100c-.600 0-1.200-.1-1.800-.2-1.200 2.1-3.4 3.5-6 3.5-1.1 0-2.1-.3-3-.7-1.2 2.800-4 4.700-7.2 4.700-3.400 0-6.200-2.100-7.300-5.100-.5.100-1 .2-1.500.2C1.7 27.6-.1 24.4-.1 21c0-2.5 1.4-4.700 3.3-5.900-.4-1-.6-2-.6-3.200C2.6 7.400 6.2 3.800 10.700 3.8c2.6 0 5 1.2 6.500 3.2C18 5.2 19 4 20 4Z"
  />
      <text x="21" y="19.500" textAnchor="middle" fontSize="7.400" fontStyle="italic" fontWeight="700" fill="#fff" fontFamily="var(--font-inter), sans-serif">salesforce</text>
    </svg>;
}
function SlackMark() {
  return <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#36C5F0" d="M9 2a2 2 0 0 1 2 2v5H9a2 2 0 0 1 0-4V4a2 2 0 0 1 0-2ZM4 9h5a2 2 0 0 1 0 4H4a2 2 0 0 1 0-4Z" />
      <path fill="#2EB67D" d="M22 9a2 2 0 0 1-2 2h-5V9a2 2 0 0 1 4 0h1a2 2 0 0 1 2 0ZM13 4a2 2 0 0 1 4 0v5a2 2 0 0 1-4 0Z" />
      <path fill="#ECB22E" d="M15 22a2 2 0 0 1-2-2v-5h2a2 2 0 0 1 0 4v1a2 2 0 0 1 0 2Zm5-7h-5a2 2 0 0 1 0-4h5a2 2 0 0 1 0 4Z" />
      <path fill="#E01E5A" d="M2 15a2 2 0 0 1 2-2h5v2a2 2 0 0 1-4 0H4a2 2 0 0 1-2 0Zm9 5a2 2 0 0 1-4 0v-5a2 2 0 0 1 4 0Z" />
    </svg>;
}

/* three tools either side of the hub */
const LEFT = [
  { name: "Salesforce", mark: <SalesforceMark />, connected: true },
  { name: "HubSpot", mark: <SimpleMark icon={siHubspot} />, connected: true },
  { name: "Calendar", mark: <SimpleMark icon={siGooglecalendar} /> }
];
const RIGHT = [
  { name: "Zoho", mark: <SimpleMark icon={siZoho} viewBox="0 6.5 24 11" /> },
  { name: "Slack", mark: <SlackMark />, connected: true },
  { name: "API & Webhooks", mark: <Code2 aria-hidden strokeWidth={2.4} color="#2b7cf0" /> }
];
const FEATURES = [
  { label: "Bi-directional sync", icon: Repeat },
  { label: "Real-time updates", icon: Zap },
  { label: "Secure & compliant", icon: ShieldCheck },
  { label: "No complex setup", icon: LayoutGrid }
];
/* two strands joining into the hub, in a 130 x 160 box; the right side is mirrored */
const STRANDS = ["M 8 40 C 62 40, 62 80, 130 80", "M 8 120 C 62 120, 62 80, 130 80"];

function ToolCard({ tool, order }) {
  return <li className="intg-card-slot" data-order={order}>
      <article className="intg-card">
        <span className="intg-logo">{tool.mark}</span>
        <h3>{tool.name}</h3>
        {tool.connected ? <span className="intg-status">
            <CircleCheck aria-hidden size={14} />
            Connected
          </span> : <Link href="/integrations" className="intg-connect" aria-label={`Connect ${tool.name}`}>
            <Plus aria-hidden size={14} />
            Connect
          </Link>}
      </article>
    </li>;
}

function Strands({ side }) {
  return <div aria-hidden className="intg-strands" data-side={side}>
      <svg viewBox="0 0 130 160" preserveAspectRatio="none">
        {STRANDS.map((d, i) => <g key={d} style={{ "--i": i + (side === "right" ? 2 : 0) }}>
            <path d={d} pathLength="100" className="intg-line" />
            <path d={d} pathLength="100" className="intg-packet" />
          </g>)}
      </svg>
      <span style={{ top: "25%" }} />
      <span style={{ top: "75%" }} />
    </div>;
}

/* how far an element must move to sit on the hub; offsets ignore transforms, so it stays accurate mid-animation */
function toHub(el, hub) {
  const centre = (node) => {
    let x = node.offsetWidth / 2;
    let y = node.offsetHeight / 2;
    for (let n = node; n; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y };
  };
  const a = centre(el);
  const b = centre(hub);
  return { x: b.x - a.x, y: b.y - a.y };
}

/*
 * Tied to the scroll position: as the section rises from under the hero, the hub
 * appears and the tools travel out from the middle. Scrolling back reverses it.
 */
function useBurst(ref) {
  useEffect(() => {
    const root = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.open = "true";
      return;
    }
    const ctx = gsap.context((self) => {
      const q = self.selector;
      const hub = q(".intg-hub-wrap")[0];
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: q(".intg-flow")[0],
          start: "top 96%",
          end: "center 52%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          // the travelling lights start once the lines have arrived
          onUpdate: (st) => {
            root.dataset.open = String(st.progress > 0.92);
          }
        }
      });
      tl.fromTo(hub, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.6)" }, 0);
      q(".intg-card-slot").forEach((card) => {
        const order = Number(card.dataset.order);
        tl.fromTo(card, { x: () => toHub(card, hub).x, y: () => toHub(card, hub).y, scale: 0.35 }, { x: 0, y: 0, scale: 1, duration: 0.55 }, 0.15 + order * 0.09);
        tl.fromTo(card, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.15 + order * 0.09);
      });
      // each strand draws from the hub outwards, then its end dot pops
      tl.fromTo(q(".intg-line"), { strokeDashoffset: -100 }, { strokeDashoffset: 0, duration: 0.4 }, 0.35);
      tl.fromTo(q(".intg-strands > span"), { scale: 0 }, { scale: 1, duration: 0.15, ease: "back.out(2.5)" }, 0.7);
      tl.fromTo(q(".intg-status"), { scale: 0 }, { scale: 1, duration: 0.15, stagger: 0.04, ease: "back.out(2.2)" }, 0.76);
      tl.fromTo(q(".intg-bar"), { clipPath: "inset(0 50% 0 50% round 999px)", opacity: 0 }, { clipPath: "inset(-40% -10% -60% -10% round 999px)", opacity: 1, duration: 0.3 }, 0.7);
    }, root);
    return () => ctx.revert();
  }, [ref]);
}

function IntegrationSection() {
  const root = useRef(null);
  // `seen` plays the entrance once; `live` pauses the looping motion off screen
  const [seen, setSeen] = useState(false);
  const [live, setLive] = useState(false);
  useBurst(root);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.intersectionRatio >= 0.2) setSeen(true);
    }, { threshold: [0, 0.2] });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return <section ref={root} id="integrations" aria-labelledby="integrations-heading" data-seen={seen} data-live={live} className="intg section-x">
      <div className="flex items-end justify-between gap-4">
        <div className="intg-in" style={{ "--d": 0 }}>
          <p className="eyebrow-sm">Integrations</p>
          <h2 id="integrations-heading" className="display-section mt-[calc(var(--u)*1)] text-[max(1.6rem,calc(var(--u)*2.7))]">
            Connects with the tools you already use.
          </h2>
        </div>
        <Link href="/integrations" className="intg-in group hidden shrink-0 items-center gap-2 text-[max(0.75rem,calc(var(--u)*1.1))] sm:inline-flex" style={{ "--d": 1 }}>
          View all integrations
          <ArrowRight size={14} aria-hidden className="transition-transform duration-250 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="intg-flow">
        <div className="intg-row">
          <ul className="intg-group" data-side="left" aria-label="Integrations">
            {LEFT.map((t, i) => <ToolCard key={t.name} tool={t} order={2 - i} />)}
          </ul>
          <Strands side="left" />
          <div className="intg-hub-wrap">
            <span aria-hidden className="intg-pulse" />
            <span aria-hidden className="intg-pulse" />
            <div className="intg-hub">
              <img src="/brand/aurlynn-mark.png" alt="" width={120} height={104} loading="lazy" decoding="async" />
              <span>AURLYNN</span>
            </div>
          </div>
          <Strands side="right" />
          <ul className="intg-group" data-side="right" aria-label="More integrations">
            {RIGHT.map((t, i) => <ToolCard key={t.name} tool={t} order={i} />)}
          </ul>
        </div>
      </div>

      <ul className="intg-bar">
        {FEATURES.map(({ label, icon: Icon }, i) => <li key={label} style={{ "--i": i }}>
            <span className="intg-bar-icon">
              <Icon aria-hidden size={18} strokeWidth={1.8} />
            </span>
            {label}
          </li>)}
      </ul>
      <Link href="/integrations" className="mt-6 inline-flex items-center gap-2 text-sm sm:hidden">
        View all integrations <ArrowRight size={14} aria-hidden />
      </Link>
    </section>;
}
export {
  IntegrationSection
};
