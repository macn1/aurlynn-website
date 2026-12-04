"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { faqSets } from "@/data/faqs";

const crumbs = [["Home", "/"], ["Pricing", "/pricing"]];

const model = [
  ["Per-minute rate", "You pay for the minutes your agent spends on calls. No per-seat charges."],
  // CONFIRM: what setup includes.
  ["One-time setup", "We configure your agent, languages, call flows and integrations."],
  ["Monthly plan", "Your plan includes a bundle of minutes each month. Minutes beyond the bundle are billed at your per-minute rate."],
];

const shapes = ["Call volume", "Languages", "Integrations", "Inbound and outbound mix", "Complexity of the workflow"];

// CONFIRM each item.
const included = [
  "All supported languages, including mixed-language speech",
  "Warm handoff with a call summary",
  "CRM and calendar integrations, plus API and webhooks",
  "Recording consent and personal data controls",
  "Data stored in India and encrypted in transit and at rest",
];

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const field = "mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-[0.95rem] outline-none transition-colors focus:border-accent";

/**
 * Savings estimator (spec 6.2). Minutes are counted with the billing rule (rounded up to the full minute).
 * It never shows Aurlynn's rate.
 */
function Estimator() {
  const [calls, setCalls] = useState("2000");
  const [length, setLength] = useState("3");
  const [cost, setCost] = useState("200000");
  const n = Math.max(0, Number(calls) || 0);
  const billable = Math.ceil(Math.max(0, Number(length) || 0));
  const minutes = n * billable;
  const monthly = Math.max(0, Number(cost) || 0);
  const perMinute = minutes ? monthly / minutes : 0;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <form className="grid gap-5" onSubmit={(e) => e.preventDefault()}>
        <label className="text-[13px] font-medium">
          Calls per month
          <input type="number" min="0" inputMode="numeric" value={calls} onChange={(e) => setCalls(e.target.value)} className={field} />
        </label>
        <label className="text-[13px] font-medium">
          Average call length (minutes)
          <input type="number" min="0" step="0.1" inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} className={field} />
        </label>
        <label className="text-[13px] font-medium">
          Current monthly cost of the team handling those calls (₹)
          <input type="number" min="0" inputMode="numeric" value={cost} onChange={(e) => setCost(e.target.value)} className={field} />
        </label>
      </form>
      <div className="rounded-2xl border border-border bg-white p-6 sm:p-8" aria-live="polite">
        <p className="mono text-[10.5px] uppercase tracking-[0.14em] text-accent">Your estimate</p>
        <p className="mt-5 font-[family-name:var(--font-sora)] text-2xl font-medium leading-snug">Your current handling cost: ₹{inr.format(monthly)} per month.</p>
        <dl className="mt-6 space-y-2 text-[0.95rem]">
          <div className="flex justify-between gap-4"><dt className="text-secondary">Call minutes per month</dt><dd className="font-medium">{inr.format(minutes)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-secondary">Your cost per call minute</dt><dd className="font-medium">₹{perMinute.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</dd></div>
        </dl>
        <p className="mt-5 text-[12.5px] leading-relaxed text-secondary">Minutes are counted the way we bill: each call is rounded up to the full minute.</p>
        <p className="mt-5 text-[0.95rem]">Request a quote to see your cost with Aurlynn.</p>
        <Button href="/book-demo?intent=quote" arrow className="mt-5">
          Get a custom quote
        </Button>
      </div>
    </div>
  );
}

// Spec section 6.2. No prices are published.
export default function Pricing() {
  return (
    <>
      <Seo title="Pricing | Aurlynn AI Voice Agents" description="Aurlynn is priced per minute of call time, with a monthly bundle of minutes and a one-time setup fee. Request a custom quote for your call volume." path="/pricing" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing"
        title="Pricing that grows with your calls, not your payroll."
        lead="Aurlynn is priced per minute of call time. Your monthly plan includes a bundle of minutes, with a one-time setup fee. Get a quote for your volume."
        primary={{ label: "Get a custom quote", href: "/book-demo?intent=quote" }}
        note="We reply to quote requests the same business day."
      />

      <Section tone="light">
        <SectionHead eyebrow="How pricing works" title="Three parts, no per-seat charges." />
        <Stagger as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
          {model.map(([t, d], n) => (
            <StaggerItem as="li" key={t} className="border-card rounded-2xl p-6">
              <span className="mono text-[11px] text-accent">0{n + 1}</span>
              <h3 className="mt-6 font-[family-name:var(--font-sora)] text-xl font-medium">{t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-secondary">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <PilotBand />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Your quote" title="What shapes your quote." />
            <ul className="mt-8 flex flex-wrap gap-2">
              {shapes.map((s) => (
                <li key={s} className="rounded-full border border-border bg-white px-4 py-2 text-[0.95rem]">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Every plan" title="Included in every plan." />
            <ul className="mt-8 space-y-3">
              {included.map((s) => (
                <li key={s} className="flex gap-3 text-[1rem]">
                  <Check size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="Savings estimator" title="What do your calls cost today?">
          Enter your numbers to see what you spend on call handling now.
        </SectionHead>
        <div className="mt-12">
          <Estimator />
        </div>
      </Section>

      <FAQSection items={faqSets.pricing} tone="light" />
      <CTABand />
    </>
  );
}
