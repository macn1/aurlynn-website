"use client";
import { ArrowRight } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { LanguageStrip } from "@/components/sections/LanguageStrip";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Link } from "@/components/ui/Link";
import { industries } from "@/data/industries";
import { useCases } from "@/data/useCases";

const crumbs = [["Home", "/"], ["Industries", "/industries"]];

// Not in the spec's sitemap; copy taken from the homepage industries section (spec 5.6).
// Ten tiles of identical size in alphabetical order, none selected by default.
export default function Industries() {
  return (
    <>
      <Seo title="AI Voice Agents by Industry in India | Aurlynn" description="Ten industries, one voice agent platform: automotive, BFSI, education, healthcare, insurance, professional services, real estate, retail, SaaS and travel." path="/industries" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Industries"
        title="Built for the conversations your business actually has."
        lead="Ten industries, one voice agent platform. Pick yours and hear a call."
        primary={{ label: "Book a demo", href: "/book-demo" }}
        visual={<LanguageStrip className="lg:flex-wrap" />}
      />

      <Section tone="light">
        <Stagger as="ul" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          {industries.map((i) => (
            <StaggerItem as="li" key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="border-card group flex h-full flex-col justify-between rounded-2xl p-5">
                <span>
                  <span className="block font-[family-name:var(--font-sora)] text-[1.02rem] font-medium leading-snug">{i.name}</span>
                  <span className="mt-2 block text-[13px] leading-relaxed text-secondary">{i.outcome}</span>
                </span>
                <span className="mt-6 flex items-center justify-between gap-2 text-[12px] text-secondary">
                  <span className="mono uppercase tracking-[0.1em]">Sample call · {i.sample.language}</span>
                  <ArrowRight size={14} aria-hidden className="shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <PilotBand />

      <RelatedLinks
        title="Or start from the call you want handled."
        links={useCases.map((u) => ({ label: u.name, href: `/use-cases/${u.slug}`, text: u.card }))}
      />
      <CTABand />
    </>
  );
}
