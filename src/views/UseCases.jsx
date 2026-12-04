"use client";
import { ArrowUpRight, CalendarCheck, LifeBuoy, MessagesSquare, PhoneIncoming, PhoneOutgoing, UserCheck } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHead } from "@/components/sections/Section";
import { CTABand } from "@/components/sections/CTABand";
import { Link } from "@/components/ui/Link";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { useCases } from "@/data/useCases";
import { industries } from "@/data/industries";

const crumbs = [["Home", "/"], ["Use Cases", "/use-cases"]];
const icons = { CalendarCheck, LifeBuoy, MessagesSquare, PhoneIncoming, PhoneOutgoing, UserCheck };

// Spec section 8.1.
export default function UseCases() {
  return (
    <>
      <Seo title="AI Voice Agent Use Cases | Aurlynn" description="Six jobs one voice agent handles: lead qualification, sales assistant, appointment booking, support, receptionist and follow-up calls." path="/use-cases" crumbs={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Use cases"
        title="One voice agent. Six jobs."
        lead="Pick the conversations you want handled. Aurlynn takes them in English and 10 Indian languages, around the clock."
        primary={{ label: "Book a demo", href: "/book-demo" }}
      />

      <Section tone="light">
        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((u) => {
            const Icon = icons[u.icon];
            return (
              <StaggerItem as="li" key={u.slug}>
                <Link href={`/use-cases/${u.slug}`} className="border-card group flex h-full min-h-[14rem] flex-col justify-between rounded-2xl p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-accent-light/50 text-dark">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="mt-8">
                    <span className="block font-[family-name:var(--font-sora)] text-xl font-medium leading-snug">{u.name}</span>
                    <span className="mt-2 block text-[0.95rem] leading-relaxed text-secondary">{u.card}</span>
                  </span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent">
                    See how it works
                    <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      <Section tone="alt">
        <SectionHead eyebrow="By industry" title="Or start from your industry." />
        <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {industries.map((i) => (
            <StaggerItem as="li" key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="border-card flex h-full items-center rounded-2xl p-5 font-[family-name:var(--font-sora)] text-[1.02rem] font-medium leading-snug">
                {i.name}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <Reveal className="mx-auto max-w-3xl rounded-2xl border border-border bg-white p-8 text-center sm:p-10">
          <h2 className="h-section !text-[clamp(1.4rem,1.6vw+0.8rem,2rem)]">Not sure which one fits?</h2>
          <p className="lead mx-auto mt-4 max-w-[52ch]">Tell us what your team spends the most time on the phone doing.</p>
          <Button href="/book-demo" arrow className="mt-7">
            Tell us
          </Button>
        </Reveal>
      </Section>

      <CTABand />
    </>
  );
}
