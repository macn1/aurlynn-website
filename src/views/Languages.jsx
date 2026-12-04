"use client";
import { ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { PilotBand } from "@/components/sections/PilotBand";
import { LanguageStrip } from "@/components/sections/LanguageStrip";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { languages, sampleSmallPrint } from "@/data/languages";
import { industries } from "@/data/industries";
import { faqSets } from "@/data/faqs";

const crumbs = [["Home", "/"], ["Languages", "/languages"]];

// Spec section 6.4. Sample recordings and transcripts are not supplied yet, so tiles link to a
// demo in that language instead of playing a sample. Every transcript must be proofread by a native speaker.
export default function Languages() {
  return (
    <>
      <Seo title="Multilingual AI Voice Agent for India | Aurlynn" description="AI voice agents in English, Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Punjabi and Odia, with automatic language detection." path="/languages" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Languages"
        title="Talk to every customer in their own language."
        lead="Aurlynn's voice agents speak English and 10 Indian languages, and understand how people really talk, switching between languages mid-sentence."
        primary={{ label: "Hear it in your language", href: "/book-demo" }}
        note="No language menu. Aurlynn detects the caller's language automatically."
        visual={<LanguageStrip className="lg:flex-wrap" />}
      />

      <Section tone="light">
        <SectionHead eyebrow="Eleven languages" title="Pick a language." />
        <Stagger as="ul" className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {languages.map((l) => (
            <StaggerItem as="li" key={l.code}>
              <Link href={`/book-demo?lang=${l.code}`} className="border-card group flex h-full min-h-[10rem] flex-col justify-between rounded-2xl p-5">
                <span lang={l.code} className="text-[clamp(1.6rem,2vw+0.8rem,2.3rem)] leading-[1.6]">{l.native}</span>
                <span className="mt-4 flex items-center justify-between text-[0.95rem]">
                  {l.name}
                  <ArrowUpRight size={16} aria-hidden className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-[12.5px] text-secondary">Sample calls in each language coming soon. {sampleSmallPrint}</p>
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead eyebrow="Mixed-language speech" title="Real callers don't stick to one language." />
          <Reveal delay={0.1}>
            <blockquote className="border-l-2 border-accent-light pl-5 font-[family-name:var(--font-sora)] text-2xl leading-snug">"Mujhe kal ka appointment chahiye, but evening mein."</blockquote>
            <p className="lead mt-5">That's how most people actually talk. Aurlynn follows the switch between languages and keeps the conversation going. Hinglish, Tanglish and other mixes are all part of how it works.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <SectionHead eyebrow="Why it matters" title="One platform instead of a team for every language." />
          <Reveal delay={0.1}>
            <p className="lead">Staffing a call team for every language is slow and costly. Aurlynn covers all eleven on one platform, around the clock.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="Hear it in your industry" title="Ten industries, each with its own sample call." />
        <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {industries.map((i) => (
            <StaggerItem as="li" key={i.slug}>
              <Link href={`/industries/${i.slug}#sample`} className="border-card flex h-full flex-col justify-between rounded-2xl p-5">
                <span className="font-[family-name:var(--font-sora)] text-[1.02rem] font-medium leading-snug">{i.name}</span>
                <span className="mono mt-6 text-[10.5px] uppercase tracking-[0.12em] text-secondary">{i.sample.language}</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <Reveal className="mx-auto max-w-3xl rounded-2xl border border-border bg-white p-8 text-center sm:p-10">
          <h2 className="h-section !text-[clamp(1.4rem,1.6vw+0.8rem,2rem)]">Need another language?</h2>
          <p className="lead mx-auto mt-4 max-w-[48ch]">Don't see yours? Tell us what you need.</p>
          <Button href="/book-demo" arrow className="mt-7">
            Tell us
          </Button>
        </Reveal>
      </Section>

      <PilotBand />
      <FAQSection items={faqSets.languages} tone="light" />
      <CTABand primary={{ label: "Hear it in your language", href: "/book-demo" }} />
    </>
  );
}
