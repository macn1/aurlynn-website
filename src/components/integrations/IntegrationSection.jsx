"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleCheck, Code2, LayoutGrid, Plus, Repeat, ShieldCheck, Zap } from "lucide-react";
import { siGooglecalendar, siHubspot, siZoho } from "simple-icons";
import { Link } from "@/components/ui/Link";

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

const TOOLS = [
  { name: "Salesforce", mark: <SalesforceMark />, connected: true },
  { name: "HubSpot", mark: <SimpleMark icon={siHubspot} />, connected: true },
  { name: "Calendar", mark: <SimpleMark icon={siGooglecalendar} /> },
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
/* the gold line behind the cards: a slow wave across the full width (1000 x 100 box) */
const LINE = "M -20 78 C 60 76, 90 50, 160 50 S 260 58, 330 54 S 430 46, 500 50 S 600 58, 670 54 S 770 46, 840 50 S 940 74, 1020 80";
/* seconds for the light to cross the line; each card glows as the light reaches it */
const LAP = 5.2;

function ToolCard({ tool, i }) {
  return <li className="intg-card-slot" style={{ "--i": i, "--ping": `${LAP * (0.12 + i * 0.152)}s` }}>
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

function IntegrationSection() {
  const root = useRef(null);
  // `seen` plays the entrance once; `live` pauses the looping light off screen
  const [seen, setSeen] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.intersectionRatio >= 0.25) setSeen(true);
    }, { threshold: [0, 0.25] });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return <section ref={root} id="integrations" aria-labelledby="integrations-heading" data-seen={seen} data-live={live} className="intg section-x" style={{ "--lap": `${LAP}s` }}>
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="intg-in eyebrow-sm" style={{ "--d": 0 }}>Integrations</p>
          <h2 id="integrations-heading" className="intg-in intg-title" style={{ "--d": 1 }}>
            Connects with the tools you already use.
          </h2>
          <p className="intg-in intg-sub" style={{ "--d": 2 }}>Plug Aurlynn into your existing stack and keep everything in sync.</p>
        </div>
        <Link href="/integrations" className="intg-in intg-all group hidden sm:inline-flex" style={{ "--d": 3 }}>
          View all integrations
          <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="intg-stage">
        <svg aria-hidden className="intg-wire" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path d={LINE} pathLength="100" className="intg-wire-glow" />
          <path d={LINE} pathLength="100" className="intg-wire-core" />
          {/* the travelling light: soft edges from layered strokes, not a blur filter, so it stays cheap to draw */}
          <path d={LINE} pathLength="100" className="intg-wire-light intg-wire-light-outer" />
          <path d={LINE} pathLength="100" className="intg-wire-light" />
          <path d={LINE} pathLength="100" className="intg-wire-spark intg-wire-spark-halo" />
          <path d={LINE} pathLength="100" className="intg-wire-spark" />
        </svg>
        <ul className="intg-cards" aria-label="Integrations">
          {TOOLS.map((t, i) => <ToolCard key={t.name} tool={t} i={i} />)}
        </ul>
      </div>

      <ul className="intg-bar">
        {FEATURES.map(({ label, icon: Icon }, i) => <li key={label} style={{ "--i": i }}>
            <span className="intg-bar-icon">
              <Icon aria-hidden size={19} strokeWidth={1.7} />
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
