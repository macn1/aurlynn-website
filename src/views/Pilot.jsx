"use client";
import { Check } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { faqSets } from "@/data/faqs";

const crumbs = [["Home", "/"], ["Pilot programme", "/pilot"]];

const steps = [
  ["Choose one use case and your languages.", null],
  ["Go live in as little as 2 days.", "We connect Aurlynn to your CRM and calendar. (For standard workflows with supported integrations.)"],
  // CONFIRM: review timing.
  ["Run it on real calls.", "A mid-pilot review at around week 6 checks progress against your goals."],
  ["Review the results at day 90.", "Against the measures you set at the start, then decide on the next step."],
];

// CONFIRM each item. Number of pilot minutes included and how extra minutes are billed still to be defined.
const included = [
  "Setup for your chosen use case",
  "The languages you choose",
  "CRM and calendar integrations, plus API and webhooks",
  "A call summary, transcript and audio recording for every call, and structured CRM fields",
  "The analytics dashboard",
  "The mid-pilot and final reviews",
];

const fit = ["A clear, repeatable type of call", "The ability to connect a CRM or calendar", "Someone on your team who can review the results with us"];

// Spec section 6.3. Data and recordings at the end of the pilot: left out until confirmed.
export default function Pilot() {
  return (
    <>
      <Seo title="90-Day Pilot Programme | Aurlynn AI Voice Agents" description="Run Aurlynn on one use case with your real customers for 90 days. A paid pilot, with the fee credited towards your annual plan if you continue." path="/pilot" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pilot programme"
        title="Prove Aurlynn on your own calls, over 90 days."
        lead="A paid pilot on one use case, with your real customers. Live in as little as 2 days, with a review along the way."
        primary={{ label: "Talk about a pilot", href: "/book-demo?intent=pilot" }}
        visual={
          <div className="rounded-2xl border border-accent/50 bg-white/85 p-7 shadow-[0_24px_60px_-30px_rgba(120,80,50,.35)] backdrop-blur">
            <p className="mono text-[10.5px] uppercase tracking-[0.14em] text-accent">Fee credit</p>
            <p className="mt-3 font-[family-name:var(--font-sora)] text-2xl font-medium leading-snug">Your pilot fee is credited towards your annual plan if you continue.</p>
          </div>
        }
      />

      <Section tone="dark">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead eyebrow="Why 90 days" title="Long enough to see real patterns." />
          <Reveal delay={0.1}>
            <p className="lead">Across busy and quiet weeks, not just one good week.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="light">
        <SectionHead eyebrow="How the pilot works" title="Four steps." />
        <Stagger as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], n) => (
            <StaggerItem as="li" key={t} className="border-card rounded-2xl p-6">
              <span className="mono text-[11px] text-accent">0{n + 1}</span>
              <h3 className="mt-6 font-[family-name:var(--font-sora)] text-lg font-medium leading-snug">{t}</h3>
              {d && <p className="mt-2 text-[0.92rem] leading-relaxed text-secondary">{d}</p>}
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="alt">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="What's included" title="Everything you need to judge it fairly." />
            <ul className="mt-8 space-y-3">
              {included.map((s) => (
                <li key={s} className="flex gap-3">
                  <Check size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="How we measure success" title="Measures agreed in writing, up front.">
              At the start, you and Aurlynn agree two or three measures in writing, such as calls answered, appointments booked, leads qualified or calls handed off. The final review is judged against these. We don't promise results in advance.
            </SectionHead>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            {/* CONFIRM: no obligation to continue; pilot does not lock the customer into the annual plan. */}
            <SectionHead eyebrow="After the pilot" title="You decide what happens next.">
              If you continue, move to an annual plan with a quarterly payment option, and the pilot fee is credited towards it. If you stop, there is no obligation to continue. The pilot is a separate, shorter commitment and does not lock you into the annual plan.
            </SectionHead>
          </div>
          <div>
            <SectionHead eyebrow="Is a pilot right for you?" title="A good fit has:" />
            <ul className="mt-8 space-y-3">
              {fit.map((s) => (
                <li key={s} className="flex gap-3">
                  <Check size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-sm mb-4 !text-accent-light">Pilot pricing</p>
          <h2 className="h-section">Pilot pricing depends on your call volume and use case.</h2>
          <Button href="/book-demo?intent=pilot" variant="light" arrow className="mt-8">
            Request a pilot quote
          </Button>
        </Reveal>
      </Section>

      <FAQSection items={faqSets.pilot} tone="alt" title="Pilot FAQ" />
      <CTABand link={null} primary={{ label: "Talk about a pilot", href: "/book-demo?intent=pilot" }} />
    </>
  );
}
