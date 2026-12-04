"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, Briefcase, Car, Cloud, Home, Landmark, Plane, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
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
const byId = Object.fromEntries(industries.map((ind) => [ind.id, ind]));

/*
 * The glass discs of the hero photo, as the layered sprites cut from it (see mergeLayers.js),
 * left to right. The outermost disc on each side is a smaller copy of its neighbour so all
 * ten industries get one. box: % of the art; d: distance from the ball, for paint order.
 */
const SLOTS = [
  { id: "professional-services", sprite: 1, d: 5, box: { left: 16.77, top: 37.43, width: 4.06, height: 23.2 } },
  { id: "retail-ecommerce", sprite: 1, d: 4, box: { left: 20.3959, top: 35.221, width: 4.8343, height: 27.6243 } },
  { id: "travel-hospitality", sprite: 2, d: 3, box: { left: 24.4015, top: 27.9006, width: 5.5709, height: 41.989 } },
  { id: "saas-technology", sprite: 3, d: 2, box: { left: 28.1768, top: 29.0055, width: 4.8343, height: 39.9171 } },
  { id: "insurance", sprite: 4, d: 1, box: { left: 31.5838, top: 19.0608, width: 8.3794, height: 57.8729 } },
  { id: "automotive", sprite: 7, d: 1, box: { left: 58.5175, top: 19.0608, width: 7.5967, height: 57.8729 } },
  { id: "real-estate", sprite: 6, d: 2, box: { left: 64.825, top: 27.7624, width: 5.8471, height: 44.0608 } },
  { id: "healthcare", sprite: 5, d: 3, box: { left: 69.7514, top: 33.8398, width: 4.7882, height: 31.9061 } },
  { id: "education", sprite: 5, d: 4, box: { left: 73.94, top: 35.75, width: 4.21, height: 28.08 } },
  { id: "bfsi", sprite: 5, d: 5, box: { left: 77.73, top: 37.67, width: 3.64, height: 24.25 } }
];
const pct = (box) => Object.fromEntries(Object.entries(box).map(([k, v]) => [k, `${v}%`]));

// outer discs first, so the inner ones sit in front as in the photo
const PAINT = [...SLOTS].sort((a, b) => b.d - a.d);

/* Which industry is under the pointer (or focused). null shows the plain hero. */
function useIndustryHover() {
  const [active, setActive] = useState(null);
  // the ball keeps the last industry while its label fades out
  const [shown, setShown] = useState(null);
  const leaveTimer = useRef(0);
  const enter = useCallback((id) => {
    clearTimeout(leaveTimer.current);
    setActive(id);
    setShown(id);
  }, []);
  // a short grace period, so moving between neighbouring discs doesn't flash the plain ball
  const leave = useCallback(() => {
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setActive(null), 120);
  }, []);
  useEffect(() => {
    // the voice bars and wave lines drop into the lower half of the ball, under the label
    heroMotion.drop = active ? 1 : 0;
    window.dispatchEvent(new Event("hero:drop"));
  }, [active]);
  useEffect(() => () => {
    clearTimeout(leaveTimer.current);
    heroMotion.drop = 0;
  }, []);
  return { active, shown, enter, leave };
}

function IndustryDiscs({ active, enter, leave }) {
  return (
    <>
    {/* silky light swirling inside the sphere while an industry shows (above the ball, under the waves) */}
    <div aria-hidden className="iorb" data-on={!!active}>
      <div className="iorb-in">
        <span />
        <span />
        <span />
      </div>
    </div>
    <ul aria-label="Industries" className="idiscs" data-active={!!active}>
      {PAINT.map(({ id, sprite, box }) => {
        const ind = byId[id];
        const Icon = ICONS[id];
        const src = `/hero/merge-v2-disc-${sprite}.webp`;
        return (
          <li key={id} className="idisc" data-on={active === id} style={pct(box)}>
            <Link
              href={ind.href}
              className="idisc-hit"
              onPointerEnter={() => enter(id)}
              onPointerLeave={leave}
              onFocus={() => enter(id)}
              onBlur={leave}
            >
              <img src={src} alt="" aria-hidden decoding="async" draggable={false} className="idisc-img" />
              <img src={src} alt="" aria-hidden decoding="async" draggable={false} className="idisc-glow" />
              <Icon aria-hidden strokeWidth={1.4} className="idisc-icon" />
              <span className="sr-only">{ind.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
    </>
  );
}

/* The hovered industry, inside the ball above the voice bars. */
function IndustryLabel({ active, shown }) {
  if (!shown) return null;
  const ind = byId[shown];
  const Icon = ICONS[shown];
  return (
    <div className="ilabel" data-on={!!active} aria-live="polite">
      <div key={shown} className="ilabel-in">
        <Icon aria-hidden strokeWidth={1.25} className="ilabel-icon" />
        <p className="ilabel-name" data-long={ind.label.length > 12}>{ind.label}</p>
        <p className="ilabel-copy">{ind.headline.join(" ")}</p>
      </div>
    </div>
  );
}

export { useIndustryHover, IndustryDiscs, IndustryLabel };
