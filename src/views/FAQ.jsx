"use client";
import { Seo, JsonLd, faqSchema } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { Accordion } from "@/components/sections/FAQSection";
import { CTABand } from "@/components/sections/CTABand";
import { faqs, faqCategories } from "@/data/faqs";

const crumbs = [["Home", "/"], ["FAQ", "/faq"]];
const slug = (c) => c.toLowerCase().replace(/[^a-z]+/g, "-");

// Spec section 7.3: grouped by theme with an in-page menu, as an accordion, with FAQPage structured data.
export default function FAQ() {
  return (
    <>
      <Seo title="FAQ | Aurlynn AI Voice Agents" description="Answers about Aurlynn's languages, setup, integrations, pricing, pilot, security and outbound calling." path="/faq" crumbs={crumbs} />
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="Short answers about languages, setup, integrations, pricing, the pilot, security and outbound calling."
        primary={{ label: "Book a demo", href: "/book-demo" }}
      />
      <Section tone="light">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[13rem_1fr] lg:gap-14">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqCategories.map((c) => (
                <li key={c}>
                  <a href={`#${slug(c)}`} className="inline-block rounded-full border border-border bg-white px-4 py-2 text-[13.5px] hover:border-accent/60 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-1.5 lg:hover:text-accent">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {faqCategories.map((c) => (
              <section key={c} id={slug(c)} aria-labelledby={`${slug(c)}-h`} className="scroll-mt-28">
                <h2 id={`${slug(c)}-h`} className="eyebrow-sm mb-2 !text-accent">{c}</h2>
                <Accordion items={faqs.filter((f) => f.c === c)} />
              </section>
            ))}
          </div>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
