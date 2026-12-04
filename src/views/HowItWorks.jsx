"use client";
import { Check } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConversationCard } from "@/components/visuals/ConversationCard";
import { FlowDiagram } from "@/components/visuals/FlowDiagram";
import { callSteps, afterCall } from "@/data/capabilities";

const crumbs = [["Home", "/"], ["How It Works", "/how-it-works"]];

// The Hinglish scene from spec section 5.4, replacing the restaurant booking.
const scene = [
  ["caller", "Mujhe kal shaam ka appointment chahiye, around 5 baje."],
  ["agent", "Zaroor. Kal shaam 5 baje ka slot available hai. Kya main book kar doon?"],
];

// CONFIRM: sequence and what the customer provides.
const setup = ["Choose your first use case and languages", "Connect your CRM and calendar", "Add the information you want the agent to use", "Choose a voice and persona", "Test calls, then go live"];

// Spec section 6.6. "Under the hood" is left out until the reply-speed figure is measured.
export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How It Works | Aurlynn AI Voice Agents"
        description="From first ring to completed action: see how Aurlynn answers, understands, acts and hands off, and how you can go live in as little as 2 days."
        path="/how-it-works"
        crumbs={crumbs}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="How it works"
        title="From first ring to completed action."
        lead="See what happens on a call, and how you go live in as little as 2 days."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        secondary={{ label: "Talk about a pilot", href: "/book-demo?intent=pilot" }}
        visual={<ConversationCard title="Sample call · Hinglish" status="Scripted scenario" turns={scene} actionLabel="Appointment booked" actionDetail="→ tomorrow, 5:00 PM" />}
      />

      <Section tone="light">
        <SectionHead eyebrow="A call from start to finish" title="Listening. Understanding. Taking action. Responding." />
        <div className="mt-12">
          <FlowDiagram steps={callSteps.map((s, n) => ({ label: `0${n + 1}`, sub: s.t }))} />
        </div>
        <Stagger as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {callSteps.map((s, n) => (
            <StaggerItem as="li" key={s.t} className="border-card rounded-2xl p-6">
              <span className="mono text-[11px] text-accent">0{n + 1} / 04</span>
              <h3 className="mt-6 font-[family-name:var(--font-sora)] text-lg font-medium leading-snug">{s.t}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-secondary">{s.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="dark">
        <SectionHead eyebrow="After the call" title="Every call leaves a complete record." />
        <Stagger as="ul" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {afterCall.map((a) => (
            <StaggerItem as="li" key={a} className="border-card flex items-center gap-3 rounded-2xl p-5">
              <Check size={16} aria-hidden className="shrink-0 text-accent-light" />
              <span className="text-[0.98rem]">{a}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <SectionHead eyebrow="Going live" title="Live in as little as 2 days." />
        <Stagger as="ol" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {setup.map((s, n) => (
            <StaggerItem as="li" key={s} className="border-card rounded-2xl p-5">
              <span className="mono text-[11px] text-accent">0{n + 1}</span>
              <p className="mt-6 font-[family-name:var(--font-sora)] font-medium leading-snug">{s}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal>
          <p className="mt-6 text-[13px] text-secondary">For standard workflows with supported integrations.</p>
        </Reveal>
      </Section>

      <PilotBand />
      <CTABand />
    </>
  );
}
