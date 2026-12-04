"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Headphones, Phone, ShieldCheck, Zap } from "lucide-react";

const COUNTRIES = [
  { code: "+91", name: "India", digits: /^[6-9]\d{9}$/ },
  { code: "+1", name: "United States / Canada", digits: /^\d{10}$/ },
  { code: "+44", name: "United Kingdom", digits: /^\d{9,10}$/ },
  { code: "+971", name: "United Arab Emirates", digits: /^\d{8,9}$/ },
  { code: "+65", name: "Singapore", digits: /^\d{8}$/ },
  { code: "+61", name: "Australia", digits: /^\d{9}$/ }
];
const FEATURES = [
  { label: "Real conversation", icon: Headphones },
  { label: "Instant callback", icon: Zap },
  { label: "No signup required", icon: ShieldCheck }
];
const BARS = 15;
/*
 * Where "Call me now" posts { countryCode, phone }. Until the calling backend exists the number
 * is handed to the Book a demo form instead, so the page never claims a call it can't place.
 */
const CALLBACK_URL = process.env.NEXT_PUBLIC_CALLBACK_URL;

function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden className="lc-flag">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.6" fill="#000080" />
    </svg>
  );
}

/*
 * The glass sphere: the voice bars always move; on hover (or while the number field has focus)
 * the glass turns liquid. Its surface ripples like water and light runs across it.
 */
function LiquidSphere({ active }) {
  const id = useId().replace(/:/g, "");
  const disp = useRef(null);
  // The water filter is only attached while it shows: an attached SVG filter re-renders the
  // turbulence on every frame, even at zero strength, which made the idle sphere expensive.
  const [liquid, setLiquid] = useState(false);
  // ease the ripple strength in and out rather than switching it on
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = disp.current;
    if (!el) return;
    let raf = 0;
    let value = Number(el.getAttribute("scale")) || 0;
    const target = active ? 22 : 0;
    let first = true;
    const step = () => {
      // keep the filter attached while it eases back out (it is attached while active anyway)
      if (first && target) setLiquid(true);
      first = false;
      value += (target - value) * 0.08;
      if (Math.abs(target - value) < 0.2) value = target;
      el.setAttribute("scale", value.toFixed(2));
      if (value !== target) raf = requestAnimationFrame(step);
      else if (!target) setLiquid(false);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return (
    <div className="lc-sphere" data-active={active}>
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id={`lc-water-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0055 0.007" numOctaves="1" seed="7" result="noise">
            <animate attributeName="baseFrequency" dur="7s" values="0.0055 0.007;0.008 0.005;0.0055 0.007" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <span aria-hidden className="lc-shadow" />
      <div className="lc-float">
        <div className="lc-glass" style={active || liquid ? { filter: `url(#lc-water-${id})` } : undefined}>
          <img src="/hero/merge-v2-ball.webp" alt="" width={519} height={519} loading="lazy" decoding="async" draggable={false} />
          <span aria-hidden className="lc-caustics" />
          <span aria-hidden className="lc-bars">
            {Array.from({ length: BARS }, (_, i) => (
              <i key={i} style={{ "--i": i, "--h": Math.exp(-(((i / (BARS - 1)) - 0.5) ** 2) / 0.05).toFixed(3) }} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

function LiveCallSection() {
  const root = useRef(null);
  const router = useRouter();
  const [seen, setSeen] = useState(false);
  // looping motion only runs while the section is on screen
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.intersectionRatio >= 0.25) setSeen(true);
    }, { threshold: [0, 0.25] });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
    if (!country.digits.test(digits)) {
      setError(`Please enter a valid ${country.name} phone number.`);
      return;
    }
    setError("");
    if (!CALLBACK_URL) {
      router.push(`/book-demo?intent=call&phone=${encodeURIComponent(`${country.code} ${digits}`)}`);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(CALLBACK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ countryCode: country.code, phone: digits }) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("We couldn't start the call just now. Please try again in a moment.");
    }
  };

  return (
    <section ref={root} id="live" aria-labelledby="live-heading" data-seen={seen} data-live={live} className="lc section-x">
      <div className="lc-grid">
        <div className="lc-in lc-left" style={{ "--d": 0 }} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
          <LiquidSphere active={hover || focus || status === "sending"} />
        </div>

        <div className="lc-right">
          <p className="lc-in lc-live" style={{ "--d": 4 }}>
            <Zap aria-hidden size={14} fill="currentColor" strokeWidth={0} />
            Live Agent
          </p>
          <p className="lc-in lc-eyebrow" style={{ "--d": 1 }}>
            <span aria-hidden className="lc-dot" />
            Live AI experience
          </p>
          <h2 id="live-heading" className="lc-in lc-title" style={{ "--d": 2 }}>Talk to Aurlynn, right now.</h2>
          <p className="lc-in lc-sub" style={{ "--d": 3 }}>Have a real conversation with our AI voice agent. No signup, no waiting.</p>

          {status === "sent" ? (
            <p className="lc-in lc-sent" style={{ "--d": 0 }} role="status">
              <Phone aria-hidden size={18} />
              Calling {country.code} {phone.replace(/\D/g, "")} now. Pick up to talk to Aurlynn.
            </p>
          ) : (
            <form className="lc-in lc-form" style={{ "--d": 4 }} onSubmit={onSubmit} noValidate>
              <div className="lc-field" data-invalid={!!error}>
                <label className="lc-country">
                  <span className="sr-only">Country code</span>
                  {country.code === "+91" ? <IndiaFlag /> : null}
                  <span className="lc-code">{country.code}</span>
                  <ChevronDown aria-hidden size={16} />
                  <select value={country.code} onChange={(e) => setCountry(COUNTRIES.find((c) => c.code === e.target.value))}>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                    ))}
                  </select>
                </label>
                <label htmlFor="lc-phone" className="sr-only">Phone number</label>
                <input
                  id="lc-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  aria-invalid={!!error}
                  aria-describedby={error ? "lc-phone-err" : undefined}
                />
              </div>
              <button type="submit" className="lc-call" disabled={status === "sending"}>
                <Phone aria-hidden size={17} fill="currentColor" strokeWidth={0} />
                {status === "sending" ? "Connecting…" : "Call me now"}
              </button>
              {error && <p id="lc-phone-err" className="lc-error" role="alert">{error}</p>}
            </form>
          )}

          <ul className="lc-in lc-features" style={{ "--d": 5 }}>
            {FEATURES.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon aria-hidden size={19} strokeWidth={1.6} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export { LiveCallSection };
