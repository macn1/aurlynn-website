"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Briefcase, Car, Cloud, Home, Landmark, Plane, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
import { Link } from "@/components/ui/Link";
import { industries } from "@/components/industries/industries";
import { heroMotion } from "@/lib/animation/heroMotion";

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

/*
 * Tile centres in ball radii from the ball centre. TALL surrounds the ball; SHORT
 * sits lower at the inner edge, for short windows where the buttons overlap the ball.
 */
const TALL = {
  automotive: [-1.55, -0.6],
  "real-estate": [-2.6, -0.34],
  education: [-2.68, 0.38],
  healthcare: [-1.55, 0.56],
  bfsi: [-3.6, -0.06],
  insurance: [1.58, -0.61],
  "saas-technology": [2.5, -0.36],
  "travel-hospitality": [1.62, 0.54],
  "retail-ecommerce": [2.84, 0.36],
  "professional-services": [3.62, -0.08]
};
const SHORT = {
  automotive: [-1.55, 0.1],
  "real-estate": [-2.6, -0.22],
  education: [-2.68, 0.46],
  healthcare: [-1.65, 0.72],
  bfsi: [-3.62, 0.08],
  insurance: [1.55, 0.1],
  "saas-technology": [2.6, -0.22],
  "travel-hospitality": [1.65, 0.72],
  "retail-ecommerce": [2.68, 0.46],
  "professional-services": [3.62, 0.08]
};
const LAYOUTS = { tall: TALL, short: SHORT };
const TILE_HALF = 0.28;

/* Orbit lines in ball radii: [rx, ry, tilt in degrees, seconds per lap of its light] */
const RINGS = [
  [4.1, 0.74, -2, 14],
  [3.05, 0.5, -9, 10],
  [2.05, 0.34, -15, 7],
  [1.5, 0.2, 8, 8]
];
/* each orbit is drawn as a near half (below) and a far half (above); the lap starts on the near one */
const arc = ([rx, ry], from) => `A ${rx * 100} ${ry * 100} 0 0 0 ${-from * rx * 100} 0`;
const nearHalf = (ring) => `M ${-ring[0] * 100} 0 ${arc(ring, -1)}`;
const farHalf = (ring) => `M ${ring[0] * 100} 0 ${arc(ring, 1)}`;
/* two lights per orbit, half a lap apart */
const SPARKS = RINGS.flatMap((ring, i) => [0, 0.5].map((offset) => ({ ring, phase: (offset + i * 0.17) % 1 })));
const STEPS = 72;

/*
 * One lap as transform/opacity keyframes, which the compositor can play without
 * touching the main thread. The far half is smaller and dimmer, and invisible
 * while it is behind the ball.
 */
function lapFrames([rx, ry, tilt], radius) {
  const cos = Math.cos(tilt * Math.PI / 180);
  const sin = Math.sin(tilt * Math.PI / 180);
  return Array.from({ length: STEPS + 1 }, (_, i) => {
    const angle = Math.PI - i / STEPS * Math.PI * 2;
    const x = rx * Math.cos(angle);
    const y = ry * Math.sin(angle);
    const far = y < -1e-6;
    const hidden = far && Math.hypot(x, y) < 1;
    return {
      transform: `translate3d(${(x * cos - y * sin) * radius}px, ${(x * sin + y * cos) * radius}px, 0) scale(${far ? 0.55 : 1})`,
      opacity: hidden ? 0 : far ? 0.5 : 1
    };
  });
}

/* Where the hover card sits (kept clear of the headline and buttons) and the line to it. */
function callout([x, y]) {
  const side = Math.sign(x);
  const cardX = side * 3.55;
  const cardY = y - 1;
  const from = [x + side * 0.36, y - TILE_HALF - 0.1];
  const to = [cardX - side * 0.15, cardY + 0.27];
  const path = `M ${from[0] * 100} ${from[1] * 100} C ${(from[0] + side * 0.35) * 100} ${(from[1] - 0.12) * 100}, ${to[0] * 100} ${(to[1] + 0.3) * 100}, ${to[0] * 100} ${to[1] * 100}`;
  return { cardX, cardY, from, path };
}

/*
 * Hovering the glass ball merges the side discs into it and brings the industries
 * into orbit around it. The hit area is the ball itself while closed and grows to
 * cover every tile while open. Only shown where there is a real pointer and enough
 * width for the tiles.
 */
function IndustryOrbit() {
  const [open, setOpen] = useState(false);
  const [layout, setLayout] = useState("tall");
  const [active, setActive] = useState(null);
  // the card keeps its last content while it fades out
  const [shown, setShown] = useState(industries[0].id);
  const zone = useRef(null);
  const sparks = useRef(null);
  const [radius, setRadius] = useState(0);
  useEffect(() => {
    if (!open || !radius || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const running = SPARKS.map(({ ring, phase }, i) => sparks.current.children[i].animate(lapFrames(ring, radius), {
      duration: ring[3] * 1e3,
      iterationStart: phase,
      iterations: Infinity
    }));
    // leave them moving while the orbit fades out, then stop
    return () => {
      setTimeout(() => running.forEach((animation) => animation.cancel()), 500);
    };
  }, [open, radius]);
  useEffect(() => {
    const set = (value) => {
      heroMotion.hush = value;
      window.dispatchEvent(new Event("hero:hush"));
    };
    set(open ? 1 : 0);
    return () => set(0);
  }, [open]);
  const show = () => {
    const el = zone.current;
    const cta = document.querySelector("[data-hero='cta']");
    const box = el.getBoundingClientRect();
    // measured from the art, as the zone itself changes size while open
    const radius = el.parentElement.offsetWidth * 0.113;
    setRadius(radius);
    if (cta) {
      const headroom = box.top + box.height / 2 - cta.getBoundingClientRect().bottom;
      setLayout(headroom >= (-TALL.insurance[1] + TILE_HALF) * radius ? "tall" : "short");
    }
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    setActive(null);
  };
  const slots = LAYOUTS[layout];
  const card = industries.find((ind) => ind.id === shown);
  const { cardX, cardY, from, path } = callout(slots[shown]);
  return <div
    data-open={open}
    data-layout={layout}
    className="orbit pointer-events-none absolute left-[calc(50%-var(--art-w)*0.495)] top-[calc(var(--u)*30.85)] hidden aspect-[2172/724] w-[var(--art-w)] [--art-w:calc(var(--u)*91.2)] [@media(hover:hover)_and_(min-width:1024px)]:block"
  >
      <div
    ref={zone}
    className="orbit-zone"
    onPointerEnter={() => !open && show()}
    onPointerLeave={hide}
  >
        <span aria-hidden className="orbit-halo" />
        <svg aria-hidden className="orbit-lines orbit-rings" viewBox="-450 -150 900 300">
          {/* hides whatever is on the far side of the ball; 100 units = ball radius */}
          <clipPath id="orbit-behind-ball" clipPathUnits="userSpaceOnUse">
            <path clipRule="evenodd" d="M -500 -250 H 500 V 250 H -500 Z M -100 0 A 100 100 0 0 1 100 0 Z" />
          </clipPath>
          {RINGS.map((ring, i) => <g key={i} transform={`rotate(${ring[2]})`}>
              <g clipPath="url(#orbit-behind-ball)">
                <path d={farHalf(ring)} className="orbit-ring orbit-ring-far" />
                <path d={nearHalf(ring)} className="orbit-ring-glow" />
                <path d={nearHalf(ring)} className="orbit-ring" />
              </g>
            </g>)}
        </svg>
        <div aria-hidden ref={sparks} className="orbit-sparks">
          {SPARKS.map((_, i) => <span key={i} className="orbit-dot" />)}
        </div>
        <ul aria-label="Industries">
          {industries.map((ind, i) => {
    const Icon = ICONS[ind.id];
    const [x, y] = slots[ind.id];
    return <li key={ind.id} className="orbit-item" style={{ "--x": x, "--y": y, "--i": i % 5 }}>
                <Link
      href={ind.href}
      className="orbit-tile"
      data-active={active === ind.id}
      style={{ animationDelay: `${i * -0.55}s` }}
      onPointerEnter={() => {
        setActive(ind.id);
        setShown(ind.id);
      }}
      onPointerLeave={() => setActive(null)}
    >
                  <Icon aria-hidden strokeWidth={1.4} className="orbit-icon" />
                  {/* non-breaking hyphen keeps "E-commerce" on one line */}
                  <span>{ind.label.replace("-", "\u2011")}</span>
                </Link>
              </li>;
  })}
        </ul>
        <div aria-hidden className="orbit-callout" data-show={active !== null}>
          <svg className="orbit-lines" viewBox="-450 -150 900 300">
            <path d={path} className="orbit-link-glow" />
            <path d={path} className="orbit-link" />
            <circle cx={from[0] * 100} cy={from[1] * 100} r="11" className="orbit-link-halo" />
            <circle cx={from[0] * 100} cy={from[1] * 100} r="5" className="orbit-link-dot" />
          </svg>
          <div className="orbit-card" style={{ "--x": cardX, "--y": cardY }}>
            <div>
              <p className="orbit-card-title">{card.label}</p>
              <p className="orbit-card-copy">{card.headline.join(" ")}</p>
            </div>
            <span className="orbit-card-arrow">
              <ArrowRight strokeWidth={1.6} />
            </span>
          </div>
        </div>
      </div>
    </div>;
}
export {
  IndustryOrbit
};
