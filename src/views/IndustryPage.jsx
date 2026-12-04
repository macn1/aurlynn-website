"use client";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { LanguageStrip } from "@/components/sections/LanguageStrip";
import { SampleCall } from "@/components/sections/SampleCall";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { HandoffVisual, RecordCard } from "@/components/visuals/Cards";
import { Link } from "@/components/ui/Link";
import { industryBySlug } from "@/data/industries";
import { useCases } from "@/data/useCases";
import { platforms } from "@/data/integrations";
import NotFound from "./NotFound";

// Spec section 8.9: ten pages, identical layout, same section order, same component sizes.
export default function IndustryPage({ slug }) {
  const ind = industryBySlug[slug];
  if (!ind) return <NotFound />;
  const crumbs = [["Home", "/"], ["Industries", "/industries"], [ind.name, `/industries/${ind.slug}`]];

  return (
    <>
      <Seo title={ind.title} description={ind.meta} path={`/industries/${ind.slug}`} crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow={`Aurlynn for ${ind.name}`}
        title={ind.h1}
        lead={ind.lead}
        primary={{ label: "Hear a sample call", href: "#sample" }}
        secondary={{ label: "Book a demo", href: `/book-demo?industry=${ind.slug}` }}
        visual={
          <div className="space-y-5">
            <img src={`/industries/${ind.slug}.webp`} alt="" width={1280} height={720} className="aspect-[16/10] w-full rounded-[28px] border border-white/70 object-cover shadow-[0_30px_80px_-40px_rgba(60,40,20,0.5)]" />
            <LanguageStrip />
          </div>
        }
      />

      <Section tone="light">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Sample call" title={`Hear Aurlynn on a ${ind.name === "BFSI" ? "BFSI" : ind.name.toLowerCase()} call.`} />
            <SampleCall language={ind.sample.language} code={ind.sample.code} scenario={ind.sample.scenario} className="mt-10" />
          </div>
          <Reveal delay={0.1} className="lg:pt-24">
            <RecordCard title="Details the agent captured" subtitle="Written to your CRM" fields={ind.captured} />
          </Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="The calls Aurlynn handles" title={`Three calls ${ind.name === "BFSI" ? "BFSI" : ind.name.toLowerCase()} teams hand over first.`} />
        <Stagger as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
          {ind.calls.map((c, n) => (
            <StaggerItem as="li" key={c} className="border-card rounded-2xl p-6">
              <span className="mono text-[11px] text-accent">{String(n + 1).padStart(2, "0")}</span>
              <p className="mt-8 font-[family-name:var(--font-sora)] text-lg font-medium leading-snug">{c}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="dark">
        <SectionHead eyebrow="How it fits your stack" title="Works with the tools you already use.">
          {ind.stack}
        </SectionHead>
        <ul className="mt-10 flex flex-wrap gap-2">
          {platforms.map((p) => (
            <li key={p} className="rounded-full border border-white/15 px-4 py-2 text-[13.5px] text-white/80">{p}</li>
          ))}
        </ul>
        <Link href="/integrations" className="mt-8 inline-block text-sm text-accent-light underline underline-offset-4 hover:text-white">
          See all integrations
        </Link>
      </Section>

      <Section tone="light">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          <SectionHead eyebrow="Handled with care" title="Where your team steps in.">
            {ind.care} Customer data is stored in India and encrypted in transit and at rest.
          </SectionHead>
          <HandoffVisual reason="Conversation needs a person" context={["What the caller asked", "Details captured", "Full call summary"]} />
        </div>
      </Section>

      <PilotBand />

      <RelatedLinks
        title="Calls Aurlynn handles in every industry."
        links={useCases.map((u) => ({ label: u.name, href: `/use-cases/${u.slug}`, text: u.card }))}
      />
      <FAQSection items={ind.faq} tone="alt" title={`${ind.name} FAQ`} />
      <CTABand primary={{ label: "Book a demo", href: `/book-demo?industry=${ind.slug}` }} />
    </>
  );
}
