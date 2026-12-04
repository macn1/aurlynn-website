"use client";
import { Database, Lock, MessageSquareCheck, SlidersHorizontal, UserCheck, Scale, Building2 } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { HandoffVisual } from "@/components/visuals/Cards";
import { Button } from "@/components/ui/Button";
import { faqSets } from "@/data/faqs";
import { site } from "@/lib/site";

const crumbs = [["Home", "/"], ["Security & Trust", "/security"]];

// Spec section 7.2. Wording rules: "encrypted in transit and at rest", never "end-to-end encrypted";
// never "compliant", "bank-grade" or "military-grade".
// Left out until supplied: recording retention period, access and sub-processors list, security contact address.
const sections = [
  { Icon: Database, t: "Where your data lives", d: "Customer data is stored in India." },
  { Icon: Lock, t: "Encryption", d: "Data is encrypted in transit and at rest." },
  { Icon: MessageSquareCheck, t: "Recording and consent", d: "Aurlynn plays recording consent prompts so callers know and agree. Recordings are available to you, with controls over access." },
  // CONFIRM specifics: masking, access roles, retention settings, deletion on request.
  { Icon: SlidersHorizontal, t: "Personal data controls", d: "Control what personal data is captured, who can see it and how long it's kept." },
  { Icon: UserCheck, t: "Human oversight and approved answers", d: "Aurlynn answers from the knowledge base you approve, and hands off to a person with a full summary when a conversation needs one." },
  // LEGAL review. No certifications are claimed.
  { Icon: Scale, t: "Compliance", d: "Aurlynn is designed to help you meet your obligations under India's Digital Personal Data Protection Act. No certifications are claimed." },
  // LEGAL review: RBI, IRDAI and healthcare rules.
  { Icon: Building2, t: "Regulated industries", d: "For BFSI, healthcare and insurance, Aurlynn does not give financial, medical or insurance advice. Sensitive requests go to your team." },
];

export default function Security() {
  return (
    <>
      <Seo title="Security & Trust | Aurlynn AI Voice Agents" description="How Aurlynn protects customer conversations: data stored in India, encrypted in transit and at rest, recording consent and personal data controls." path="/security" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Security & trust"
        title="Every conversation stays protected."
        lead="Aurlynn is built for businesses that handle sensitive customer information, with controls you can verify."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        visual={
          <div className="rounded-2xl border border-border bg-white/80 p-6 backdrop-blur">
            <ul className="grid gap-3 text-[0.95rem]">
              {sections.slice(0, 4).map((s) => (
                <li key={s.t} className="flex items-center gap-3">
                  <s.Icon size={16} aria-hidden className="shrink-0 text-accent" />
                  {s.d}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section tone="light">
        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <StaggerItem as="li" key={s.t} className="border-card rounded-2xl p-6">
              <s.Icon size={22} aria-hidden className="text-accent" />
              <h2 className="mt-5 font-[family-name:var(--font-sora)] text-xl font-medium">{s.t}</h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-secondary">{s.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          <SectionHead eyebrow="Human oversight" title="A person is always one step away.">
            When a conversation needs a human, Aurlynn hands off with a full summary, so the caller never starts again.
          </SectionHead>
          <HandoffVisual dark reason="Conversation needs a person" context={["What the caller asked", "Details captured", "Full call summary"]} />
        </div>
      </Section>

      <Section tone="alt">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="h-section">Security overview</h2>
          <p className="lead mx-auto mt-4 max-w-[56ch]">A short overview covering hosting, what is stored, retention and sub-processors.</p>
          <Button href={`mailto:${site.supportEmail}?subject=${encodeURIComponent("Security overview request")}`} arrow className="mt-7">
            Request our security overview
          </Button>
        </Reveal>
      </Section>

      <FAQSection items={faqSets.security} tone="light" />
      <CTABand />
    </>
  );
}
