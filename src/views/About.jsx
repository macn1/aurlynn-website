"use client";
import { Mail } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConversationToAction } from "@/components/visuals/ConversationToAction";
import { site } from "@/lib/site";

const crumbs = [["Home", "/"], ["About", "/about"]];

// Spec section 7.1. No founder or team details, and no named individuals, until supplied.
// Principles are proposed in the spec ("edit freely"). Company location left out until supplied.
const beliefs = [
  ["Customers should speak in their own language.", "No language menus, and no asking people to switch. Aurlynn follows how people actually talk, including mixed speech."],
  ["We only say what's true.", "Our sample calls are labelled. We publish numbers only after we've measured them."],
  ["A person is always one step away.", "When a conversation needs a human, Aurlynn hands off with a full summary."],
];

export default function About() {
  return (
    <>
      <Seo title="About Aurlynn | AI Voice Agents for India" description="Aurlynn builds AI voice agents that answer, qualify, book and follow up on calls in English and 10 Indian languages." path="/about" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About Aurlynn"
        title="We're building voice AI that speaks the way India talks."
        lead="Aurlynn builds AI voice agents that answer, qualify, book and follow up on calls in English and 10 Indian languages."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        secondary={{ label: "Start with a pilot", href: "/pilot" }}
        visual={<ConversationToAction />}
      />

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead eyebrow="What we do" title="Voice agents that finish the job." />
          <Reveal delay={0.1} className="text-[1.1rem] leading-relaxed">
            <p>Aurlynn builds AI voice agents that answer, qualify, book and follow up on calls, in English and 10 Indian languages, and hand off to a person when a conversation needs one.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="What we believe" title="Three principles." />
        <Stagger as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
          {beliefs.map(([t, d]) => (
            <StaggerItem as="li" key={t} className="border-card rounded-2xl p-6">
              <span aria-hidden className="block h-px w-10 bg-accent" />
              <p className="mt-5 font-[family-name:var(--font-sora)] text-xl font-medium leading-snug">{t}</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-secondary">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <Reveal>
          <SectionHead eyebrow="Where to find us" title="Write to us." />
          <a href={`mailto:${site.supportEmail}`} className="mt-6 inline-flex items-center gap-2 text-lg underline decoration-accent underline-offset-4 hover:text-accent">
            <Mail size={17} aria-hidden />
            {site.supportEmail}
          </a>
        </Reveal>
      </Section>

      <CTABand link={{ label: "Start with a pilot", href: "/pilot" }} />
    </>
  );
}
