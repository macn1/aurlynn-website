"use client";
import { Check } from "lucide-react";
import { Seo, softwareSchema } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FlowDiagram } from "@/components/visuals/FlowDiagram";
import { HandoffVisual } from "@/components/visuals/Cards";
import { Link } from "@/components/ui/Link";
import { useCaseBySlug } from "@/data/useCases";
import { industries } from "@/data/industries";
import { platforms } from "@/data/integrations";
import { afterCall } from "@/data/capabilities";
import NotFound from "./NotFound";

// Spec section 8.2: use-case page template (six pages).
export default function UseCasePage({ slug }) {
  const u = useCaseBySlug[slug];
  if (!u) return <NotFound />;
  const crumbs = [["Home", "/"], ["Use Cases", "/use-cases"], [u.name, `/use-cases/${u.slug}`]];

  return (
    <>
      <Seo title={u.title} description={u.meta} path={`/use-cases/${u.slug}`} crumbs={crumbs} schema={[softwareSchema(u.meta)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow={`Use case · ${u.name}`}
        title={u.h1}
        lead={u.lead}
        primary={{ label: "Hear a sample call", href: "#industries" }}
        secondary={{ label: "Book a demo", href: "/book-demo" }}
        visual={
          <div className="rounded-2xl border border-border bg-white/80 p-6 shadow-[0_24px_60px_-30px_rgba(10,10,11,.2)] backdrop-blur">
            <p className="mono mb-5 text-[10.5px] uppercase tracking-[0.14em] text-accent">What Aurlynn does</p>
            <FlowDiagram steps={u.steps.map((s, n) => ({ label: `Step ${n + 1}`, sub: s }))} vertical />
          </div>
        }
      />

      <Section tone="dark">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <SectionHead eyebrow="The problem" title={u.problem} />
          <Reveal delay={0.1}>
            <p className="lead">Aurlynn takes these calls in English and 10 Indian languages, around the clock.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="light">
        <SectionHead eyebrow="What Aurlynn does" title="Four steps, on every call." />
        <Stagger as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {u.steps.map((s, n) => (
            <StaggerItem as="li" key={s} className="border-card rounded-2xl p-6">
              <span className="mono text-[11px] text-accent">0{n + 1}</span>
              <p className="mt-8 font-[family-name:var(--font-sora)] text-[1.05rem] font-medium leading-snug">{s}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="alt" id="industries" className="scroll-mt-20">
        <SectionHead eyebrow="Hear it in your industry" title="Pick your industry and hear a call." />
        <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {industries.map((i) => (
            <StaggerItem as="li" key={i.slug}>
              <Link href={`/industries/${i.slug}#sample`} className="border-card group flex h-full flex-col justify-between rounded-2xl p-5">
                <span className="font-[family-name:var(--font-sora)] text-[1.02rem] font-medium leading-snug">{i.name}</span>
                <span className="mono mt-6 text-[10.5px] uppercase tracking-[0.12em] text-secondary">Sample call · {i.sample.language}</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="After every call" title="What you get after every call." />
            <Stagger as="ul" className="mt-8 space-y-3">
              {afterCall.slice(0, 4).map((a) => (
                <StaggerItem as="li" key={a} className="flex items-center gap-3 text-[1.02rem]">
                  <Check size={16} aria-hidden className="shrink-0 text-accent" />
                  {a}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div>
            <SectionHead eyebrow="Fits your stack" title="Works with the tools you already use." />
            <ul className="mt-8 flex flex-wrap gap-2">
              {platforms.map((p) => (
                <li key={p} className="rounded-full border border-border bg-white px-4 py-2 text-[13.5px]">{p}</li>
              ))}
            </ul>
            <Link href="/integrations" className="mt-6 inline-block text-sm underline decoration-accent underline-offset-4 hover:text-accent">
              See all integrations
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          {u.handoff ? (
            <SectionHead eyebrow="When a person steps in" title="Your team takes over with the full story.">
              {u.handoff}
            </SectionHead>
          ) : (
            <SectionHead eyebrow="Outbound rules" title="Follow-ups only. Never cold calls.">
              {u.outbound}
            </SectionHead>
          )}
          <HandoffVisual reason="Conversation needs a person" context={["What the caller asked", "Details captured", "Full call summary"]} />
        </div>
      </Section>

      <PilotBand tone="light" />

      <RelatedLinks
        tone="alt"
        title="Industries using this call."
        links={industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}`, text: i.outcome }))}
      />
      <FAQSection items={u.faq} tone="light" />
      <CTABand />
    </>
  );
}
