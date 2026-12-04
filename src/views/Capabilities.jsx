"use client";
import { AudioLines, BookOpenCheck, CalendarCheck, FileText, Languages, Lock, Smartphone, UserRoundCheck } from "lucide-react";
import { Seo, softwareSchema } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConversationToAction } from "@/components/visuals/ConversationToAction";
import { Link } from "@/components/ui/Link";
import { capabilities } from "@/data/capabilities";
import { faqSets } from "@/data/faqs";

const crumbs = [["Home", "/"], ["Capabilities", "/capabilities"]];
const icons = { AudioLines, BookOpenCheck, CalendarCheck, FileText, Languages, Smartphone, UserRoundCheck };
const description = "See what Aurlynn's AI voice agents do on every call: understand mixed-language speech, book, qualify, update your CRM and hand off to a person.";

// Spec section 6.5.
export default function Capabilities() {
  return (
    <>
      <Seo title="AI Voice Agent Features and Capabilities | Aurlynn" description={description} path="/capabilities" crumbs={crumbs} schema={[softwareSchema(description)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Capabilities"
        title="Everything a voice agent needs to actually get the job done."
        lead="From understanding mixed-language speech to updating your CRM, here is what Aurlynn does on every call."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        visual={<ConversationToAction />}
      />

      <Section tone="light" label="Capabilities">
        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => {
            const Icon = icons[c.icon];
            return (
              <StaggerItem as="li" key={c.id} className="border-card flex h-full flex-col rounded-2xl p-6">
                <span className="grid size-10 place-items-center rounded-full bg-accent-light/50 text-dark">
                  <Icon size={18} aria-hidden />
                </span>
                <h2 className="mt-7 font-[family-name:var(--font-sora)] text-xl font-medium leading-snug">{c.name}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-secondary">{c.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      <Section tone="dark" label="Protects your data">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-accent-light">
              <Lock size={19} aria-hidden />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-2xl font-medium">Protects your data</h2>
              <p className="lead mt-2 max-w-[62ch]">Customer data stored in India, encrypted in transit and at rest, recording consent prompts and personal data controls.</p>
            </div>
          </div>
          <Link href="/security" className="shrink-0 text-sm text-accent-light underline underline-offset-4 hover:text-white">
            Read our security overview
          </Link>
        </Reveal>
      </Section>

      <PilotBand />
      <FAQSection items={faqSets.capabilities} tone="light" />
      <CTABand />
    </>
  );
}
