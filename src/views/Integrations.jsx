"use client";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FlowDiagram } from "@/components/visuals/FlowDiagram";
import { Button } from "@/components/ui/Button";
import { platforms, integrationGroups, duringCall } from "@/data/integrations";
import { faqSets } from "@/data/faqs";

const crumbs = [["Home", "/"], ["Integrations", "/integrations"]];

// Spec section 6.7. Neutral labels, no "Connected" badges, no Slack.
// "For developers" (API docs link) is left out until the docs exist.
export default function Integrations() {
  return (
    <>
      <Seo title="Integrations: Salesforce, HubSpot, Zoho CRM | Aurlynn" description="Connect Aurlynn to Salesforce, HubSpot, Zoho CRM, Google and Outlook Calendar, or any system with an API or webhooks. Live in as little as 2 days." path="/integrations" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Integrations"
        title="Plugs into the tools you already use."
        lead="Aurlynn reads from and writes to your CRM and calendar during the call, so your records are updated before the caller hangs up."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        visual={
          <ul className="grid grid-cols-2 gap-3">
            {platforms.map((p) => (
              <li key={p} className="rounded-2xl border border-border bg-white/80 px-5 py-6 text-center font-[family-name:var(--font-sora)] text-[1rem] font-medium backdrop-blur">
                {p}
              </li>
            ))}
          </ul>
        }
      />

      <Section tone="light">
        <Stagger as="ul" className="grid gap-4 md:grid-cols-3">
          {integrationGroups.map((g) => (
            <StaggerItem as="li" key={g.id} className="border-card rounded-2xl p-6">
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-medium leading-snug">{g.name}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-secondary">{g.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="dark">
        <SectionHead eyebrow="During a call" title="What happens while the caller is still on the line." />
        <div className="mt-12">
          <FlowDiagram dark steps={duringCall} />
        </div>
      </Section>

      <Section tone="alt">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="h-section">Using another tool?</h2>
          <p className="lead mx-auto mt-4 max-w-[52ch]">Using something else? Our API and webhooks connect to any system that has one. Tell us what you use.</p>
          <Button href="/book-demo" arrow className="mt-7">
            Tell us what you use
          </Button>
        </Reveal>
      </Section>

      <PilotBand tone="light" />
      <FAQSection items={faqSets.integrations} tone="alt" />
      <CTABand />
    </>
  );
}
